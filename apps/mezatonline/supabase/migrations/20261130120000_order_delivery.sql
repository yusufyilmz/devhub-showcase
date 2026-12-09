-- Participants record delivery and disputes. Operators with catalog review can resolve a dispute.
create table auction_private.order_delivery_events (
  event_id bigint generated always as identity primary key,
  auction_id uuid not null references auction_private.orders (auction_id),
  actor_id uuid not null,
  previous_status text not null,
  next_status text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

alter table auction_private.order_delivery_events enable row level security;
revoke all on auction_private.order_delivery_events
  from public, anon, authenticated, service_role;

create function auction_private.order_delivery_targets(purchase auction_private.orders, actor_role text)
returns text[]
language sql
stable
set search_path = ''
as $$
  select case
    when actor_role = 'seller' and purchase.status = 'paid' then array['fulfillment', 'disputed']
    when actor_role = 'seller' and purchase.status = 'fulfillment' then array['fulfillment', 'shipped', 'disputed']
    when actor_role = 'seller' and purchase.status = 'shipped' then array['shipped', 'disputed']
    when actor_role in ('seller', 'buyer') and purchase.status in ('delivered', 'completed') then array['disputed']
    when actor_role = 'buyer' and purchase.status = 'shipped' then array['delivered', 'disputed']
    when actor_role = 'buyer' and purchase.status in ('paid', 'fulfillment') then array['disputed']
    when actor_role = 'operator' and purchase.status = 'disputed' then array['fulfillment', 'shipped', 'delivered', 'cancelled', 'refunded']
    else array[]::text[]
  end;
$$;

revoke all on function auction_private.order_delivery_targets(auction_private.orders, text)
  from public, anon, authenticated, service_role;

create function public.record_order_delivery(target_slug text, next_status text, note text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  purchase auction_private.orders;
  seller uuid;
  actor uuid := auth.uid();
  actor_role text;
  clean_note text := btrim(coalesce(note, ''));
  targets text[];
begin
  if actor is null or next_status is null or not auction_private.is_confirmed_member() then
    return null;
  end if;

  select orders.* into purchase
  from auction_private.orders as orders
  join auction_private.auctions as lot on lot.id = orders.auction_id
  where lot.slug = target_slug
  for update of orders;
  if purchase.auction_id is null then return null; end if;

  select lot.seller_id into seller
  from auction_private.auctions as lot
  where lot.id = purchase.auction_id;

  actor_role := case
    when actor = purchase.buyer_id then 'buyer'
    when actor = seller then 'seller'
    when public.has_pilot_scope('review_catalog') then 'operator'
    else null
  end;
  if actor_role is null then return null; end if;

  targets := auction_private.order_delivery_targets(purchase, actor_role);
  if not (next_status = any (targets)) then return null; end if;
  if (next_status = 'disputed' or purchase.status = 'disputed' or next_status = purchase.status)
    and char_length(clean_note) not between 1 and 1000 then
    return null;
  end if;
  if char_length(clean_note) > 1000 then return null; end if;

  if next_status is distinct from purchase.status then
    begin
      update auction_private.orders
      set status = next_status
      where auction_id = purchase.auction_id;
    exception
      when others then
        if sqlerrm in ('invalid_order_transition', 'order_completion_requires_settlement') then
          return null;
        end if;
        raise;
    end;
  end if;

  insert into auction_private.order_delivery_events (
    auction_id, actor_id, previous_status, next_status, note
  ) values (
    purchase.auction_id, actor, purchase.status, next_status, clean_note
  );
  return next_status;
end;
$$;

create function public.read_order_delivery(target_slug text)
returns table (
  event_id bigint,
  previous_status text,
  next_status text,
  note text,
  created_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select events.event_id, events.previous_status, events.next_status, events.note, events.created_at
  from auction_private.order_delivery_events as events
  join auction_private.orders as orders on orders.auction_id = events.auction_id
  join auction_private.auctions as lot on lot.id = orders.auction_id
  where lot.slug = target_slug
    and auction_private.is_confirmed_member()
    and (
      orders.buyer_id = auth.uid()
      or lot.seller_id = auth.uid()
      or public.has_pilot_scope('review_catalog')
    )
  order by events.event_id;
$$;

create function public.read_order_delivery_actions(target_slug text)
returns text[]
language sql
stable
security definer
set search_path = ''
as $$
  select auction_private.order_delivery_targets(orders, case
    when orders.buyer_id = auth.uid() then 'buyer'
    when lot.seller_id = auth.uid() then 'seller'
    when public.has_pilot_scope('review_catalog') then 'operator'
    else null
  end)
  from auction_private.orders as orders
  join auction_private.auctions as lot on lot.id = orders.auction_id
  where lot.slug = target_slug and auction_private.is_confirmed_member();
$$;

create function public.read_participant_order(target_slug text)
returns table (
  amount_kurus bigint,
  title text,
  status text,
  payment_source text,
  breakdown jsonb,
  participant text
)
language sql
stable
security definer
set search_path = ''
as $$
  select purchase.amount_kurus, lot.title, purchase.status, purchase.payment_source,
         auction_private.order_cost_breakdown(purchase),
         case
           when purchase.buyer_id = auth.uid() then 'buyer'
           when lot.seller_id = auth.uid() then 'seller'
           else 'operator'
         end
  from auction_private.orders as purchase
  join auction_private.auctions as lot on lot.id = purchase.auction_id
  where lot.slug = target_slug
    and auction_private.is_confirmed_member()
    and (
      purchase.buyer_id = auth.uid()
      or lot.seller_id = auth.uid()
      or public.has_pilot_scope('review_catalog')
    );
$$;

revoke all on function public.record_order_delivery(text, text, text),
  public.read_participant_order(text),
  public.read_order_delivery(text),
  public.read_order_delivery_actions(text)
  from public, anon, authenticated, service_role;
grant execute on function public.record_order_delivery(text, text, text),
  public.read_participant_order(text),
  public.read_order_delivery(text),
  public.read_order_delivery_actions(text)
  to authenticated;
