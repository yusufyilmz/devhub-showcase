-- Pilot fee inputs are zero until a fee policy is approved and disclosed.
alter table auction_private.auctions
  add column seller_commission_bps integer not null default 0
    check (seller_commission_bps between 0 and 10000),
  add column buyer_shipping_kurus bigint not null default 0
    check (buyer_shipping_kurus between 0 and 999999999999),
  add column buyer_tax_kurus bigint not null default 0
    check (buyer_tax_kurus between 0 and 999999999999);

alter table auction_private.orders
  add column seller_commission_kurus bigint not null default 0
    check (seller_commission_kurus between 0 and amount_kurus),
  add column buyer_shipping_kurus bigint not null default 0
    check (buyer_shipping_kurus between 0 and 999999999999),
  add column buyer_tax_kurus bigint not null default 0
    check (buyer_tax_kurus between 0 and 999999999999);

-- Both settlement paths already hold the auction row lock when inserting an order.
create function auction_private.snapshot_order_costs()
returns trigger language plpgsql set search_path = ''
as $$
begin
  select (new.amount_kurus * lot.seller_commission_bps + 5000) / 10000,
         lot.buyer_shipping_kurus, lot.buyer_tax_kurus
    into strict new.seller_commission_kurus, new.buyer_shipping_kurus, new.buyer_tax_kurus
    from auction_private.auctions lot where lot.id = new.auction_id;
  return new;
end;
$$;

create function auction_private.guard_order_costs()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if row(new.amount_kurus, new.seller_commission_kurus, new.buyer_shipping_kurus, new.buyer_tax_kurus)
     is distinct from row(old.amount_kurus, old.seller_commission_kurus, old.buyer_shipping_kurus, old.buyer_tax_kurus)
  then
    raise exception 'order_costs_are_immutable';
  end if;
  return new;
end;
$$;

revoke all on function auction_private.snapshot_order_costs(), auction_private.guard_order_costs()
  from public, anon, authenticated, service_role;

create trigger snapshot_order_costs before insert on auction_private.orders
  for each row execute function auction_private.snapshot_order_costs();
create trigger guard_order_costs before update on auction_private.orders
  for each row execute function auction_private.guard_order_costs();

create function auction_private.order_cost_breakdown(purchase auction_private.orders)
returns jsonb language sql immutable set search_path = ''
as $$
  select jsonb_build_object(
    'price', purchase.amount_kurus,
    'commission', purchase.seller_commission_kurus,
    'shipping', purchase.buyer_shipping_kurus,
    'tax', purchase.buyer_tax_kurus,
    'buyerTotal', purchase.amount_kurus + purchase.buyer_shipping_kurus + purchase.buyer_tax_kurus,
    'sellerTotal', purchase.amount_kurus - purchase.seller_commission_kurus
  );
$$;

revoke all on function auction_private.order_cost_breakdown(auction_private.orders)
  from public, anon, authenticated, service_role;

drop function public.read_winner_order(text);
create function public.read_winner_order(target_slug text)
returns table (amount_kurus bigint, title text, status text, payment_source text, breakdown jsonb)
language sql stable security definer set search_path = ''
as $$
  select purchase.amount_kurus, lot.title, purchase.status, purchase.payment_source,
         auction_private.order_cost_breakdown(purchase)
  from auction_private.orders as purchase
  join auction_private.auctions as lot on lot.id = purchase.auction_id
  where lot.slug = target_slug and purchase.buyer_id = auth.uid()
    and (select auction_private.is_confirmed_member());
$$;

drop function public.read_member_order_history();
create function public.read_member_order_history()
returns table (kind text, slug text, title text, amount_kurus bigint, created_at timestamptz, breakdown jsonb)
language sql stable security definer set search_path = ''
as $$
  with actor as (
    select id from auth.users where id = auth.uid() and email_confirmed_at is not null
  )
  (
    select 'purchase'::text, lot.slug, lot.title, orders.amount_kurus, orders.created_at,
           auction_private.order_cost_breakdown(orders)
    from auction_private.orders as orders
    join auction_private.auctions as lot on lot.id = orders.auction_id
    where orders.buyer_id = (select id from actor)
    order by orders.created_at desc, orders.auction_id
    limit 25
  )
  union all
  (
    select 'sale'::text, lot.slug, lot.title, orders.amount_kurus, orders.created_at,
           auction_private.order_cost_breakdown(orders)
    from auction_private.orders as orders
    join auction_private.auctions as lot on lot.id = orders.auction_id
    where lot.seller_id = (select id from actor)
    order by orders.created_at desc, orders.auction_id
    limit 25
  )
  order by 1, 5 desc, 2;
$$;

revoke all on function public.read_winner_order(text), public.read_member_order_history()
  from public, anon, authenticated, service_role;
grant execute on function public.read_winner_order(text), public.read_member_order_history()
  to authenticated;
