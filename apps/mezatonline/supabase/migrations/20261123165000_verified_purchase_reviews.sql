create table auction_private.seller_reviews (
  auction_id uuid primary key references auction_private.orders(auction_id),
  public_id uuid not null unique default gen_random_uuid(),
  buyer_id uuid not null,
  seller_id uuid not null,
  item_id uuid not null,
  stars smallint not null check (stars between 1 and 5),
  body text check (char_length(body) <= 1000),
  state text not null default 'active' check (state in ('active', 'withdrawn', 'moderated')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (buyer_id <> seller_id)
);

create table auction_private.seller_review_events (
  id bigint generated always as identity primary key,
  auction_id uuid not null references auction_private.seller_reviews(auction_id),
  actor_id uuid not null,
  operation text not null check (operation in ('created','edited','withdrawn','moderated','restored')),
  reason text,
  created_at timestamptz not null default now()
);

-- Cases raised by the order fraud/dispute pipeline or a privileged reviewer.
-- Events preserve exclusions and subsequent clearances separately from review content.
create table auction_private.sale_eligibility_events (
  id bigint generated always as identity primary key,
  auction_id uuid not null references auction_private.orders(auction_id),
  actor_id uuid not null,
  excluded boolean not null,
  reason text not null check (char_length(btrim(reason)) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index seller_reviews_public on auction_private.seller_reviews(seller_id, created_at desc)
  where state = 'active';
create index sale_eligibility_history on auction_private.sale_eligibility_events(auction_id, id desc);
create index order_completion_by_seller on auction_private.order_lifecycle_events(seller_id, auction_id)
  where event_type = 'completed' and review_candidate;

alter table auction_private.seller_reviews enable row level security;
alter table auction_private.seller_review_events enable row level security;
alter table auction_private.sale_eligibility_events enable row level security;
revoke all on auction_private.seller_reviews, auction_private.seller_review_events,
  auction_private.sale_eligibility_events from public, anon, authenticated, service_role;

create view auction_private.eligible_seller_sales as
select event.auction_id, event.buyer_id, event.seller_id, event.item_id
from auction_private.order_lifecycle_events as event
join auction_private.orders as purchase on purchase.auction_id = event.auction_id
join auction_private.auctions as lot on lot.id = event.auction_id
join auth.users as buyer on buyer.id = event.buyer_id and buyer.email_confirmed_at is not null
where event.event_type = 'completed' and event.review_candidate
  and event.buyer_id <> event.seller_id and event.item_id is not null
  and purchase.buyer_id = event.buyer_id and lot.seller_id = event.seller_id
  and lot.catalog_item_id = event.item_id and purchase.payment_source = 'provider'
  and purchase.status = 'completed' and purchase.settled_at is not null
  and not exists (select 1 from auction_private.order_lifecycle_events as reversal
    where reversal.auction_id = event.auction_id and reversal.event_type = 'reversed')
  and not coalesce((select decision.excluded from auction_private.sale_eligibility_events as decision
    where decision.auction_id = event.auction_id order by decision.id desc limit 1), false);

revoke all on auction_private.eligible_seller_sales from public, anon, authenticated, service_role;

create function public.read_winner_review(target_slug text)
returns table (auction_id uuid, stars integer, body text)
language sql stable security definer set search_path = ''
as $$
  select sale.auction_id, review.stars::integer, review.body
  from auction_private.eligible_seller_sales as sale
  join auction_private.auctions as lot on lot.id = sale.auction_id
  left join auction_private.seller_reviews as review
    on review.auction_id = sale.auction_id and review.state <> 'withdrawn'
  where lot.slug = target_slug and sale.buyer_id = auth.uid()
    and (review.state is null or review.state = 'active');
$$;

create function public.save_seller_review(target_order uuid, rating integer, note text)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  sale record;
  previous auction_private.seller_reviews;
  message text := nullif(btrim(coalesce(note, '')), '');
  operation text;
begin
  if (rating is not null and rating not between 1 and 5) or char_length(message) > 1000 then
    return false;
  end if;
  perform 1 from auction_private.orders where auction_id = target_order and buyer_id = actor for update;
  if not found then return false; end if;
  select * into sale from auction_private.eligible_seller_sales where auction_id = target_order;
  if not found then return false; end if;
  select * into previous from auction_private.seller_reviews where auction_id = target_order;
  if previous.state = 'moderated' then return false; end if;
  if rating is null then
    if previous.state is distinct from 'active' then return true; end if;
    update auction_private.seller_reviews set state = 'withdrawn', updated_at = now()
      where auction_id = target_order;
    operation := 'withdrawn';
  else
    if previous.state = 'active' and previous.stars = rating and previous.body is not distinct from message
    then return true; end if;
    insert into auction_private.seller_reviews (auction_id,buyer_id,seller_id,item_id,stars,body)
    values (target_order,actor,sale.seller_id,sale.item_id,rating,message)
    on conflict (auction_id) do update set stars = excluded.stars, body = excluded.body,
      state = 'active', updated_at = now();
    operation := case when previous.auction_id is null then 'created' else 'edited' end;
  end if;
  insert into auction_private.seller_review_events (auction_id,actor_id,operation)
    values (target_order,actor,operation);
  return true;
end;
$$;

create function public.moderate_seller_purchase(
  target_order uuid, operation text, note text
)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  owner uuid;
  customer uuid;
  reason text := btrim(coalesce(note,''));
  next_state text;
  next_exclusion boolean;
begin
  if not public.has_pilot_scope('manage_roles') or char_length(reason) not between 1 and 1000
    or operation is null or operation not in ('exclude_sale','restore_sale','hide_review','restore_review')
  then return false; end if;
  select lot.seller_id, purchase.buyer_id into owner, customer
  from auction_private.orders as purchase join auction_private.auctions as lot on lot.id = purchase.auction_id
  where purchase.auction_id = target_order for update of purchase;
  if not found or actor in (owner, customer) then return false; end if;
  if operation in ('hide_review','restore_review') then
    next_state := case when operation = 'hide_review' then 'moderated' else 'active' end;
    update auction_private.seller_reviews set state = next_state, updated_at = now()
      where auction_id = target_order and state = case when next_state = 'active' then 'moderated' else 'active' end;
    if not found then return false; end if;
    insert into auction_private.seller_review_events (auction_id, actor_id, operation, reason)
      values (target_order,actor,case when next_state = 'active' then 'restored' else 'moderated' end,reason);
  else
    next_exclusion := operation = 'exclude_sale';
    if coalesce((select excluded from auction_private.sale_eligibility_events
      where auction_id = target_order order by id desc limit 1),false) = next_exclusion
    then return true; end if;
    insert into auction_private.sale_eligibility_events (auction_id, actor_id, excluded, reason)
      values (target_order,actor,next_exclusion,reason);
  end if;
  return true;
end;
$$;

revoke all on function public.read_winner_review(text), public.save_seller_review(uuid,integer,text),
  public.moderate_seller_purchase(uuid,text,text) from public, anon, authenticated, service_role;
grant execute on function public.read_winner_review(text), public.save_seller_review(uuid,integer,text),
  public.moderate_seller_purchase(uuid,text,text) to authenticated;
