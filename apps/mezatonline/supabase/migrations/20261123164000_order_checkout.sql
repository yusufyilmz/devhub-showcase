alter table auction_private.orders
  add column status text not null default 'awaiting_payment'
    check (status in ('awaiting_payment','paid','fulfillment','shipped','delivered',
      'completed','disputed','cancelled','refunded')),
  add column payment_source text check (payment_source in ('simulated','provider')),
  add column settled_at timestamptz,
  add constraint order_settlement_source
    check (settled_at is null or payment_source is not distinct from 'provider'),
  add constraint order_completion_requires_settlement
    check (status <> 'completed' or settled_at is not null);

create function auction_private.validate_order_transition()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if new.status is distinct from old.status and not (case old.status
    when 'awaiting_payment' then new.status in ('paid','cancelled')
    when 'paid' then new.status in ('fulfillment','disputed','refunded')
    when 'fulfillment' then new.status in ('shipped','disputed','refunded')
    when 'shipped' then new.status in ('delivered','disputed','refunded')
    when 'delivered' then new.status in ('completed','disputed','refunded')
    when 'completed' then new.status in ('disputed','refunded')
    when 'disputed' then new.status in ('fulfillment','shipped','delivered','completed','cancelled','refunded')
    else false
  end) then
    raise exception 'invalid_order_transition';
  end if;
  if old.payment_source is not null and new.payment_source is distinct from old.payment_source then
    raise exception 'order_payment_source_is_immutable';
  end if;
  if old.settled_at is not null and new.settled_at is distinct from old.settled_at then
    raise exception 'order_settlement_time_is_immutable';
  end if;
  return new;
end;
$$;

revoke all on function auction_private.validate_order_transition()
  from public, anon, authenticated, service_role;
create trigger validate_order_transition
  before update of status, payment_source, settled_at on auction_private.orders
  for each row execute function auction_private.validate_order_transition();

create table auction_private.order_payment_attempts (
  auction_id uuid not null references auction_private.orders(auction_id) on delete cascade,
  request_id uuid not null,
  result text not null check (result in ('paid','declined')),
  created_at timestamptz not null default now(),
  primary key (auction_id, request_id)
);
create unique index order_one_successful_simulation
  on auction_private.order_payment_attempts(auction_id) where result = 'paid';

create table auction_private.order_lifecycle_events (
  event_id bigint generated always as identity primary key,
  auction_id uuid not null references auction_private.orders(auction_id),
  buyer_id uuid not null,
  seller_id uuid not null,
  item_id uuid,
  event_type text not null check (event_type in ('completed','reversed')),
  review_candidate boolean not null,
  created_at timestamptz not null default now(),
  unique (auction_id, event_type)
);

alter table auction_private.order_payment_attempts enable row level security;
alter table auction_private.order_lifecycle_events enable row level security;
revoke all on auction_private.order_payment_attempts, auction_private.order_lifecycle_events
  from public, anon, authenticated, service_role;

-- Provider and fulfillment integrations will advance real orders under server authority.
-- A pilot payment never produces a completed sale or review candidate.
create function auction_private.record_order_lifecycle_event()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if new.payment_source = 'provider' and new.status is distinct from old.status
    and (new.status = 'completed' or (new.status in ('refunded','cancelled') and old.settled_at is not null))
  then
    insert into auction_private.order_lifecycle_events (
      auction_id, buyer_id, seller_id, item_id, event_type, review_candidate
    )
    select new.auction_id, new.buyer_id, lot.seller_id, lot.catalog_item_id,
      case when new.status = 'completed' then 'completed' else 'reversed' end,
      new.status = 'completed' and new.buyer_id <> lot.seller_id and lot.catalog_item_id is not null
    from auction_private.auctions as lot where lot.id = new.auction_id
    on conflict (auction_id, event_type) do nothing;
  end if;
  return new;
end;
$$;

revoke all on function auction_private.record_order_lifecycle_event()
  from public, anon, authenticated, service_role;
create trigger record_order_lifecycle_event after update of status on auction_private.orders
  for each row execute function auction_private.record_order_lifecycle_event();

create function public.read_winner_order(target_slug text)
returns table (amount_kurus bigint, title text, status text, payment_source text)
language sql stable security definer set search_path = ''
as $$
  select purchase.amount_kurus, lot.title, purchase.status, purchase.payment_source
  from auction_private.orders as purchase
  join auction_private.auctions as lot on lot.id = purchase.auction_id
  where lot.slug = target_slug and purchase.buyer_id = auth.uid()
    and (select auction_private.is_confirmed_member());
$$;

create function public.simulate_winner_payment(
  target_slug text, payment_request uuid, simulate_decline boolean
)
returns text language plpgsql security definer set search_path = ''
as $$
declare
  purchase auction_private.orders;
  outcome text;
begin
  if payment_request is null or simulate_decline is null
    or not auction_private.is_confirmed_member() then return null; end if;

  select orders.* into purchase
  from auction_private.orders as orders
  join auction_private.auctions as lot on lot.id = orders.auction_id
  where lot.slug = target_slug and orders.buyer_id = auth.uid()
  for update of orders;
  if not found then return null; end if;

  select result into outcome from auction_private.order_payment_attempts
    where auction_id = purchase.auction_id and request_id = payment_request;
  if found then return outcome; end if;
  if purchase.status = 'paid' and purchase.payment_source = 'simulated' then return 'paid'; end if;
  if purchase.status <> 'awaiting_payment' or purchase.payment_source is not null then return null; end if;

  outcome := case when simulate_decline then 'declined' else 'paid' end;
  insert into auction_private.order_payment_attempts (auction_id, request_id, result)
    values (purchase.auction_id, payment_request, outcome);
  if outcome = 'paid' then
    update auction_private.orders set status = 'paid', payment_source = 'simulated'
      where auction_id = purchase.auction_id;
  end if;
  return outcome;
end;
$$;

revoke all on function public.read_winner_order(text), public.simulate_winner_payment(text, uuid, boolean)
  from public, anon, authenticated, service_role;
grant execute on function public.read_winner_order(text), public.simulate_winner_payment(text, uuid, boolean)
  to authenticated;
