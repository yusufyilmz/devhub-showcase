alter table public.personal_stores
  add column draft_presentation jsonb,
  add column published_presentation jsonb;

revoke update (layout, accent, is_public) on public.personal_stores from authenticated;

create function public.write_member_store(
  target_username text, operation text, presentation jsonb default null
)
returns boolean language plpgsql security definer set search_path = ''
as $$
begin
  if operation is null or operation not in ('draft', 'publish', 'unpublish')
    or not auction_private.is_confirmed_member() then
    return false;
  end if;

  if operation <> 'unpublish' then
    if jsonb_typeof(presentation) is distinct from 'object'
      or not (presentation ?& array['accent','appearance','avatarUrl','bio','coverUrl','gallery','layout'])
      or presentation - array['accent','appearance','avatarUrl','bio','coverUrl','gallery','layout'] <> '{}'::jsonb
      or coalesce(presentation->>'accent', '') not in ('indigo', 'teal', 'amber')
      or coalesce(presentation->>'appearance', '') not in ('light', 'dark')
      or coalesce(presentation->>'layout', '') not in ('classic', 'grid')
      or jsonb_typeof(presentation->'bio') not in ('string', 'null')
      or char_length(presentation->>'bio') > 500
      or jsonb_typeof(presentation->'gallery') <> 'array' then
      return false;
    end if;

    if jsonb_array_length(presentation->'gallery') > 4 or exists (
      select 1 from (
        select presentation->'avatarUrl' as value
        union all select presentation->'coverUrl'
        union all select value from jsonb_array_elements(presentation->'gallery')
      ) as image
      where image.value <> 'null'::jsonb and (
        jsonb_typeof(image.value) <> 'string'
        or char_length(image.value #>> '{}') > 500
        or (image.value #>> '{}') !~ '^https://[^/@[:space:]]+(/[^[:space:]]*)?$'
      )
    ) or (presentation->'gallery') @> '[null]'::jsonb then
      return false;
    end if;
  end if;

  update public.personal_stores as store
  set draft_presentation = case when operation = 'unpublish' then store.draft_presentation else presentation end,
      published_presentation = case when operation = 'publish' then presentation else store.published_presentation end,
      is_public = case when operation = 'draft' then store.is_public else operation = 'publish' end,
      accent = case when operation = 'publish' then presentation->>'accent' else store.accent end,
      layout = case when operation = 'publish' then presentation->>'layout' else store.layout end,
      updated_at = now()
  from public.profiles as profile
  where store.user_id = (select auth.uid()) and profile.user_id = store.user_id
    and profile.username = target_username
    and target_username not in ('account', 'admin', 'api', 'auctions', 'auth', 'catalog',
      'profile', 'robots', 'sitemap', 'stores', 'theme');

  return found;
end;
$$;
revoke all on function public.write_member_store(text, text, jsonb) from public, anon, authenticated;
grant execute on function public.write_member_store(text, text, jsonb) to authenticated;

create or replace function public.read_public_member_store(target_username text)
returns jsonb language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'username', profile.username,
    'avatarUrl', coalesce(store.published_presentation->'avatarUrl', to_jsonb(profile.avatar_url)),
    'bio', coalesce(store.published_presentation->'bio', to_jsonb(profile.bio)),
    'coverUrl', store.published_presentation->'coverUrl',
    'gallery', coalesce(store.published_presentation->'gallery', '[]'::jsonb),
    'appearance', coalesce(store.published_presentation->>'appearance', 'light'),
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
