create index orders_buyer_history on auction_private.orders (buyer_id, created_at desc);

create function public.read_member_order_history()
returns table (kind text, slug text, title text, amount_kurus bigint, created_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  with actor as (
    select id from auth.users where id = auth.uid() and email_confirmed_at is not null
  )
  (
    select 'purchase'::text, lot.slug, lot.title, orders.amount_kurus, orders.created_at
    from auction_private.orders as orders
    join auction_private.auctions as lot on lot.id = orders.auction_id
    where orders.buyer_id = (select id from actor)
    order by orders.created_at desc, orders.auction_id
    limit 25
  )
  union all
  (
    select 'sale'::text, lot.slug, lot.title, orders.amount_kurus, orders.created_at
    from auction_private.orders as orders
    join auction_private.auctions as lot on lot.id = orders.auction_id
    where lot.seller_id = (select id from actor)
    order by orders.created_at desc, orders.auction_id
    limit 25
  )
  order by 1, 5 desc, 2;
$$;

revoke all on function public.read_member_order_history()
  from public, anon, authenticated, service_role;
grant execute on function public.read_member_order_history() to authenticated;
