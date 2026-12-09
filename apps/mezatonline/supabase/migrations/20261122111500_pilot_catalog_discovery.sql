alter table auction_private.auctions
  add column catalog_item_id uuid references public.catalog_items (id);

create index auctions_catalog_item on auction_private.auctions (catalog_item_id)
  where catalog_item_id is not null;

create function auction_private.check_catalog_publication()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if new.catalog_item_id is not null and not exists (
    select 1
    from public.catalog_items as item
    join public.seller_applications as seller on seller.applicant_id = item.seller_id
    where item.id = new.catalog_item_id and item.seller_id = new.seller_id
      and (not new.published or (item.status = 'approved' and seller.status = 'verified'))
  ) then
    raise exception 'catalog_item_not_eligible';
  end if;
  return new;
end;
$$;

revoke execute on function auction_private.check_catalog_publication() from public, anon, authenticated;

create trigger check_catalog_publication
  before insert or update of catalog_item_id, seller_id, published on auction_private.auctions
  for each row execute function auction_private.check_catalog_publication();

create function public.discover_catalog(
  search_text text default '',
  category_filter text default '',
  seller_filter text default '',
  auction_filter text default '',
  max_price bigint default null,
  sort_order text default 'ending',
  page_index integer default 0
)
returns table (
  slug text, title text, category text, seller_name text,
  price_kurus bigint, auction_status text, ends_at timestamptz
)
language sql stable security definer set search_path = ''
as $$
  with listings as (
    select a.slug, item.title, item.category, seller.display_name as seller_name,
      coalesce(sale.amount_kurus, bid.amount_kurus, a.opening_kurus) as price_kurus,
      case
        when a.state <> 'pending' then a.state
        when statement_timestamp() < a.starts_at then 'scheduled'
        when statement_timestamp() >= a.ends_at then 'closing'
        else 'open'
      end as auction_status,
      a.ends_at, item.created_at
    from auction_private.auctions as a
    join public.catalog_items as item on item.id = a.catalog_item_id
      and item.seller_id = a.seller_id and item.status = 'approved'
    join public.seller_applications as seller on seller.applicant_id = item.seller_id
      and seller.status = 'verified'
    left join auction_private.orders as sale on sale.auction_id = a.id
    left join lateral (
      select amount_kurus from auction_private.bids where auction_id = a.id
      order by amount_kurus desc limit 1
    ) as bid on true
    where a.published and a.slug ~ '^[a-z0-9-]{1,80}$'
      and (coalesce(category_filter, '') = '' or item.category = category_filter)
      and strpos(lower(seller.display_name), lower(left(btrim(coalesce(seller_filter, '')), 120))) > 0
      and strpos(lower(item.title || ' ' || item.description), lower(left(btrim(coalesce(search_text, '')), 120))) > 0
  )
  select l.slug, l.title, l.category, l.seller_name, l.price_kurus, l.auction_status, l.ends_at
  from listings as l
  where (coalesce(auction_filter, '') = '' or l.auction_status = auction_filter)
    and (max_price is null or l.price_kurus <= max_price)
  order by
    case when sort_order = 'price_asc' then l.price_kurus end,
    case when sort_order = 'price_desc' then l.price_kurus end desc,
    case when sort_order = 'newest' then l.created_at end desc,
    case when coalesce(sort_order, 'ending') not in ('price_asc', 'price_desc', 'newest')
      then l.auction_status in ('sold', 'unsold') end,
    l.ends_at, l.slug
  limit 25 offset (24 * greatest(0, least(coalesce(page_index, 0), 999)));
$$;

revoke all on function public.discover_catalog(text, text, text, text, bigint, text, integer)
  from public, anon, authenticated;
grant execute on function public.discover_catalog(text, text, text, text, bigint, text, integer)
  to anon, authenticated;
