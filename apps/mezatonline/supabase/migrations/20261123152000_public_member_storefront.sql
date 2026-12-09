-- Keep existing usernames intact. Reject new collisions with application routes.
alter table public.profiles add constraint profiles_username_reserved check (
  username not in ('account', 'admin', 'api', 'auctions', 'auth', 'catalog', 'profile',
    'robots', 'sitemap', 'stores', 'theme')
) not valid;

create or replace function public.read_public_member_store(target_username text)
returns jsonb language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'username', profile.username,
    'avatarUrl', profile.avatar_url,
    'bio', profile.bio,
    'layout', store.layout,
    'accent', store.accent,
    'items', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', listing.id, 'title', listing.title, 'description', listing.description,
        'category', listing.category, 'auctionSlug', listing.auction_slug
      ) order by listing.created_at desc, listing.id)
      from (
        select item.id, item.title, item.description, item.category, item.created_at,
          (
            select auction.slug
            from auction_private.auctions as auction
            where auction.catalog_item_id = item.id and auction.seller_id = profile.user_id
              and auction.published and auction.state = 'pending'
              and auction.ends_at > statement_timestamp()
            order by auction.starts_at, auction.id
            limit 1
          ) as auction_slug
        from public.catalog_items as item
        where item.seller_id = profile.user_id and item.status = 'approved'
        order by item.created_at desc, item.id
        limit 24
      ) as listing
    ), '[]'::jsonb)
  )
  from public.profiles as profile
  join public.personal_stores as store on store.user_id = profile.user_id
  where profile.username = lower(target_username) and store.is_public
    and lower(target_username) not in ('account', 'admin', 'api', 'auctions', 'auth', 'catalog',
      'profile', 'robots', 'sitemap', 'stores', 'theme');
$$;

-- A legacy store alias is public only when both storefronts are public.
create function public.resolve_member_store_alias(target_slug text)
returns text language sql stable security definer set search_path = ''
as $$
  select profile.username
  from public.auction_stores as legacy
  join public.profiles as profile on profile.user_id = legacy.seller_id
  join public.personal_stores as store on store.user_id = profile.user_id
  where legacy.slug = target_slug
    and store.is_public and public.is_public_auction_store(legacy.id)
    and profile.username not in ('account', 'admin', 'api', 'auctions', 'auth', 'catalog',
      'profile', 'robots', 'sitemap', 'stores', 'theme');
$$;
revoke all on function public.resolve_member_store_alias(text) from public, anon, authenticated;
grant execute on function public.resolve_member_store_alias(text) to anon, authenticated;
