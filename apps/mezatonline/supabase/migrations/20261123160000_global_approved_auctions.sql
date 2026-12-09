-- Published legacy lots remain discoverable. Member submissions enter the auction
-- table through the approval transaction and must retain their approved decision.
create function public.discover_approved_auctions(
  search_text text default '',
  category_filter text default '',
  seller_filter text default '',
  auction_filter text default '',
  max_price bigint default null,
  sort_order text default 'ending',
  page_index integer default 0,
  ending_only boolean default false
)
returns table (
  slug text, title text, category text, seller_name text,
  price_kurus bigint, auction_status text, ends_at timestamptz
)
language sql stable security definer set search_path = ''
as $$
  with listed as (
    select a.slug, a.title, coalesce(item.category, '') as category,
      coalesce('@' || profile.username, legacy.display_name, '') as seller_name,
      coalesce(bid.amount_kurus, a.opening_kurus) as price_kurus,
      case when a.starts_at > statement_timestamp() then 'scheduled' else 'open' end as auction_status,
      a.starts_at, a.ends_at, classification.category_slug
    from auction_private.auctions as a
    left join auction_private.auction_submissions as submission on submission.id = a.id
    left join public.catalog_items as item on item.id = a.catalog_item_id and item.seller_id = a.seller_id
    left join auction_private.catalog_subcategories as classification on classification.slug = item.category
    left join public.seller_applications as legacy on legacy.applicant_id = a.seller_id and legacy.status = 'verified'
    left join public.personal_stores as store on store.user_id = a.seller_id and store.is_public
    left join public.profiles as profile on profile.user_id = store.user_id
      and profile.username not in ('account', 'admin', 'api', 'auctions', 'auth', 'catalog',
        'profile', 'robots', 'sitemap', 'stores', 'theme')
    left join lateral (
      select amount_kurus from auction_private.bids
      where auction_id = a.id order by amount_kurus desc limit 1
    ) as bid on true
    where a.published and a.state = 'pending' and a.ends_at > statement_timestamp()
      and a.slug ~ '^[a-z0-9-]{1,80}$'
      and (submission.id is null or submission.status = 'approved')
      and strpos(lower(a.title), lower(left(btrim(coalesce(search_text, '')), 120))) > 0
  )
  select l.slug, l.title, l.category, l.seller_name, l.price_kurus, l.auction_status, l.ends_at
  from listed as l
  where (coalesce(category_filter, '') = '' or category_filter in (l.category, l.category_slug))
    and (coalesce(auction_filter, '') = '' or l.auction_status = auction_filter)
    and (coalesce(seller_filter, '') = '' or strpos(lower(l.seller_name), lower(left(btrim(seller_filter), 120))) > 0)
    and (max_price is null or l.price_kurus <= max_price)
    and (not coalesce(ending_only, false) or (
      l.auction_status = 'open' and l.ends_at <= statement_timestamp() + interval '24 hours'
    ))
  order by
    case when sort_order = 'newest' then l.starts_at end desc,
    case when sort_order = 'price_asc' then l.price_kurus end,
    case when sort_order = 'price_desc' then l.price_kurus end desc,
    l.ends_at, l.slug
  limit 25 offset (least(999, greatest(0, coalesce(page_index, 0))) * 24);
$$;
revoke all on function public.discover_approved_auctions(text, text, text, text, bigint, text, integer, boolean)
  from public, anon, authenticated;
grant execute on function public.discover_approved_auctions(text, text, text, text, bigint, text, integer, boolean)
  to anon, authenticated;

create or replace function auction_private.read_lot(lot_slug text) returns jsonb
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
    'saleKurus', o.amount_kurus,
    'listing', case when seller.applicant_id is not null or submission.id is not null
      or profile.username is not null then
      jsonb_build_object(
        'category', coalesce(item.category, ''),
        'sellerName', coalesce('@' || profile.username, seller.display_name, ''),
        'sellerUsername', profile.username
      )
    end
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
  left join auction_private.auction_submissions submission on submission.id = a.id
  left join public.personal_stores storefront on storefront.user_id = a.seller_id and storefront.is_public
  left join public.profiles profile on profile.user_id = storefront.user_id
    and profile.username not in ('account', 'admin', 'api', 'auctions', 'auth', 'catalog',
      'profile', 'robots', 'sitemap', 'stores', 'theme')
  left join public.catalog_items item on item.id = a.catalog_item_id
    and item.seller_id = a.seller_id and (item.status = 'approved' or submission.id is not null)
  left join public.seller_applications seller on seller.applicant_id = item.seller_id
    and seller.status = 'verified'
  where a.slug = lot_slug and a.published and (submission.id is null or submission.status = 'approved');
$$;
