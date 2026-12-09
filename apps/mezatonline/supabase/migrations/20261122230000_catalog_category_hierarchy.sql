create table auction_private.catalog_categories (
  slug text primary key
);

create table auction_private.catalog_subcategories (
  slug text primary key,
  category_slug text not null references auction_private.catalog_categories (slug)
);

revoke all on auction_private.catalog_categories, auction_private.catalog_subcategories
  from public, anon, authenticated, service_role;

insert into auction_private.catalog_categories (slug) values
  ('antiques-and-collectibles'),
  ('clothing-and-accessories'),
  ('electronics'),
  ('home-and-living');

-- Only listing-eligible subcategories are included here.
insert into auction_private.catalog_subcategories (slug, category_slug) values
  ('clocks-and-watches', 'antiques-and-collectibles'),
  ('decorative-arts', 'antiques-and-collectibles'),
  ('art-and-prints', 'antiques-and-collectibles'),
  ('collectibles', 'antiques-and-collectibles'),
  ('historic-paper', 'antiques-and-collectibles'),
  ('coins-and-medals', 'antiques-and-collectibles'),
  ('cultural-property', 'antiques-and-collectibles'),
  ('clothing', 'clothing-and-accessories'),
  ('shoes', 'clothing-and-accessories'),
  ('bags-and-accessories', 'clothing-and-accessories'),
  ('phones', 'electronics'),
  ('computers-and-tablets', 'electronics'),
  ('audio-and-video', 'electronics'),
  ('furniture', 'home-and-living'),
  ('home-decor', 'home-and-living'),
  ('kitchen-and-dining', 'home-and-living');

-- Keep the deployed column and its values compatible with existing clients.
alter table public.catalog_items
  drop constraint catalog_items_category,
  add constraint catalog_items_category
    foreign key (category) references auction_private.catalog_subcategories (slug);

comment on column public.catalog_items.category is
  'Listing subcategory slug. Its parent category is derived from catalog_subcategories.';

-- The existing filter accepts both parent and subcategory slugs.
create or replace function public.discover_catalog(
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
    join auction_private.catalog_subcategories as subcategory on subcategory.slug = item.category
    join public.seller_applications as seller on seller.applicant_id = item.seller_id
      and seller.status = 'verified'
    left join auction_private.orders as sale on sale.auction_id = a.id
    left join lateral (
      select amount_kurus from auction_private.bids where auction_id = a.id
      order by amount_kurus desc limit 1
    ) as bid on true
    where a.published and a.slug ~ '^[a-z0-9-]{1,80}$'
      and (coalesce(category_filter, '') = '' or category_filter in (item.category, subcategory.category_slug))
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
