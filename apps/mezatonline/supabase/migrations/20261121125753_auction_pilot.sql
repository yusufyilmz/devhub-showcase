create schema auction_private;
revoke all on schema auction_private from public;
grant usage on schema auction_private to anon, authenticated;

create table auction_private.auctions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null default '',
  seller_id uuid not null references auth.users (id),
  published boolean not null default false,
  starts_at timestamptz not null,
  ends_at timestamptz not null check (ends_at > starts_at),
  opening_kurus bigint not null check (opening_kurus between 1 and 999999999999),
  increment_kurus bigint not null check (increment_kurus between 1 and 999999999999),
  reserve_kurus bigint check (reserve_kurus between opening_kurus and 999999999999),
  buy_now_kurus bigint check (
    buy_now_kurus > opening_kurus
    and buy_now_kurus between coalesce(reserve_kurus, opening_kurus) and 999999999999
  ),
  state text not null default 'pending' check (state in ('pending', 'sold', 'unsold')),
  closed_at timestamptz
);

create index auctions_due_idx on auction_private.auctions (ends_at)
  where published and state = 'pending';

create table auction_private.bids (
  id uuid primary key default gen_random_uuid(),
  auction_id uuid not null references auction_private.auctions (id) on delete cascade,
  buyer_id uuid not null references auth.users (id),
  amount_kurus bigint not null check (amount_kurus between 1 and 999999999999),
  placed_at timestamptz not null,
  unique (auction_id, amount_kurus)
);

create table auction_private.orders (
  auction_id uuid primary key references auction_private.auctions (id) on delete cascade,
  buyer_id uuid not null references auth.users (id),
  amount_kurus bigint not null check (amount_kurus between 1 and 999999999999),
  reason text not null check (reason in ('bid', 'buy_now')),
  created_at timestamptz not null
);

create table auction_private.offer_requests (
  auction_id uuid not null references auction_private.auctions (id) on delete cascade,
  buyer_id uuid not null references auth.users (id),
  request_id uuid not null,
  kind text not null check (kind in ('bid', 'buy_now')),
  amount_kurus bigint not null,
  result jsonb not null,
  primary key (auction_id, buyer_id, request_id)
);

create table auction_private.outbox (
  id bigint generated always as identity primary key,
  auction_id uuid not null references auction_private.auctions (id) on delete cascade,
  event_type text not null check (event_type in ('bid_placed', 'auction_closed')),
  event_key uuid not null,
  created_at timestamptz not null,
  unique (auction_id, event_type, event_key)
);

alter table auction_private.auctions enable row level security;
alter table auction_private.bids enable row level security;
alter table auction_private.orders enable row level security;
alter table auction_private.offer_requests enable row level security;
alter table auction_private.outbox enable row level security;
revoke all on all tables in schema auction_private from public, anon, authenticated, service_role;

-- Browser callers can invoke this through the public wrapper. Identity comes from Auth.
create function auction_private.place_offer(
  target uuid, offer_kind text, amount bigint, request_key uuid
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  lot auction_private.auctions%rowtype;
  previous auction_private.offer_requests%rowtype;
  top_amount bigint;
  bid_id uuid;
  accepted_at timestamptz;
  result jsonb;
begin
  if actor is null or not exists (
    select 1 from auth.users where id = actor and email_confirmed_at is not null
  ) then
    raise exception 'verified_account_required';
  end if;

  if offer_kind is null or offer_kind not in ('bid', 'buy_now')
      or amount is null or amount not between 1 and 999999999999 or request_key is null then
    raise exception 'invalid_offer';
  end if;

  select * into lot from auction_private.auctions a where a.id = target and a.published for update;
  if not found then raise exception 'auction_missing'; end if;
  if lot.seller_id = actor then raise exception 'seller_cannot_bid'; end if;

  select * into previous from auction_private.offer_requests r
    where r.auction_id = target and r.buyer_id = actor and r.request_id = request_key;
  if found then
    if previous.kind <> offer_kind or previous.amount_kurus <> amount then
      raise exception 'request_conflict';
    end if;
    return previous.result;
  end if;

  accepted_at := clock_timestamp();
  if lot.state <> 'pending' or accepted_at < lot.starts_at or accepted_at >= lot.ends_at then
    raise exception 'auction_not_open';
  end if;

  select max(b.amount_kurus) into top_amount from auction_private.bids b where b.auction_id = target;
  if offer_kind = 'buy_now' then
    if lot.buy_now_kurus is null or top_amount is not null or amount <> lot.buy_now_kurus then
      raise exception 'buy_now_unavailable';
    end if;

    insert into auction_private.orders values (target, actor, amount, 'buy_now', accepted_at);
    update auction_private.auctions set state = 'sold', closed_at = accepted_at where id = target;
    insert into auction_private.outbox (auction_id, event_type, event_key, created_at)
      values (target, 'auction_closed', target, accepted_at);
  else
    if amount < coalesce(top_amount + lot.increment_kurus, lot.opening_kurus) then
      raise exception 'bid_too_low';
    end if;

    insert into auction_private.bids (auction_id, buyer_id, amount_kurus, placed_at)
      values (target, actor, amount, accepted_at) returning id into bid_id;
    insert into auction_private.outbox (auction_id, event_type, event_key, created_at)
      values (target, 'bid_placed', bid_id, accepted_at);
  end if;

  result := jsonb_build_object('kind', offer_kind, 'amountKurus', amount, 'acceptedAt', accepted_at);
  insert into auction_private.offer_requests values (target, actor, request_key, offer_kind, amount, result);
  return result;
end;
$$;

create function auction_private.close_auction(target uuid) returns text
language plpgsql set search_path = ''
as $$
declare
  lot auction_private.auctions%rowtype;
  top_bid auction_private.bids%rowtype;
  result text;
  decided_at timestamptz;
begin
  select * into lot from auction_private.auctions a where a.id = target and a.published for update;
  if not found then return null; end if;
  if lot.state <> 'pending' then return lot.state; end if;

  decided_at := clock_timestamp();
  if decided_at < lot.ends_at then return 'pending'; end if;

  select * into top_bid from auction_private.bids b
    where b.auction_id = target order by b.amount_kurus desc limit 1;
  if found and top_bid.amount_kurus >= coalesce(lot.reserve_kurus, lot.opening_kurus) then
    result := 'sold';
    insert into auction_private.orders
      values (target, top_bid.buyer_id, top_bid.amount_kurus, 'bid', decided_at);
  else
    result := 'unsold';
  end if;

  update auction_private.auctions set state = result, closed_at = decided_at where id = target;
  insert into auction_private.outbox (auction_id, event_type, event_key, created_at)
    values (target, 'auction_closed', target, decided_at);
  return result;
end;
$$;

create function auction_private.close_due_auctions() returns void
language plpgsql set search_path = ''
as $$
declare
  target uuid;
begin
  for target in
    select a.id from auction_private.auctions a
    where a.published and a.state = 'pending' and a.ends_at <= statement_timestamp()
    order by a.ends_at limit 30 for update skip locked
  loop
    perform auction_private.close_auction(target);
  end loop;
end;
$$;

-- Only projected fields cross this boundary. The order is visible to its buyer.
create function auction_private.read_lot(lot_slug text) returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'id', a.id, 'title', a.title, 'description', a.description,
    'startsAt', a.starts_at, 'endsAt', a.ends_at, 'serverTime', statement_timestamp(),
    'openingKurus', a.opening_kurus, 'incrementKurus', a.increment_kurus,
    'topKurus', board.top_kurus,
    'minimumKurus', coalesce(board.top_kurus + a.increment_kurus, a.opening_kurus),
    'buyNowKurus', case when a.state = 'pending' and board.top_kurus is null then a.buy_now_kurus end,
    'bidCount', (select count(*) from auction_private.bids b where b.auction_id = a.id),
    'bids', board.bids,
    'state', case
      when a.state <> 'pending' then a.state
      when statement_timestamp() < a.starts_at then 'scheduled'
      when statement_timestamp() >= a.ends_at then 'closing'
      else 'open'
    end,
    'closeReason', o.reason,
    'saleKurus', o.amount_kurus
  ) || case
    when o.buyer_id = auth.uid()
      then jsonb_build_object('order', jsonb_build_object('amountKurus', o.amount_kurus, 'reason', o.reason))
    else '{}'::jsonb
  end
  from auction_private.auctions a
  cross join lateral (
    select max(history.amount_kurus) as top_kurus,
      coalesce(jsonb_agg(jsonb_build_object('amountKurus', history.amount_kurus, 'placedAt', history.placed_at)
        order by history.amount_kurus desc), '[]'::jsonb) as bids
    from (
      select b.amount_kurus, b.placed_at from auction_private.bids b
      where b.auction_id = a.id order by b.amount_kurus desc limit 20
    ) history
  ) board
  left join auction_private.orders o on o.auction_id = a.id
  where a.slug = lot_slug and a.published;
$$;

create function public.read_auction(lot_slug text) returns jsonb
language sql stable set search_path = ''
as $$ select auction_private.read_lot(lot_slug) $$;

create function public.place_auction_offer(
  target uuid, offer_kind text, amount bigint, request_key uuid
) returns jsonb
language sql set search_path = ''
as $$ select auction_private.place_offer(target, offer_kind, amount, request_key) $$;

revoke execute on all functions in schema auction_private from public, anon, authenticated, service_role;
revoke execute on function public.read_auction(text) from public, anon, authenticated, service_role;
revoke execute on function public.place_auction_offer(uuid, text, bigint, uuid) from public, anon, authenticated, service_role;
grant execute on function auction_private.read_lot(text), public.read_auction(text) to anon, authenticated;
grant execute on function auction_private.place_offer(uuid, text, bigint, uuid), public.place_auction_offer(uuid, text, bigint, uuid) to authenticated;
