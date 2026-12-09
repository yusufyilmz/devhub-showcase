-- Null preserves visibility for legacy approved listings without modifying their IDs or review history.
alter table public.catalog_items
  add column inventory_visibility text check (inventory_visibility in ('private', 'public', 'archived')),
  add column image_order text[] not null default '{}';

create function auction_private.catalog_inventory_is_visible(item public.catalog_items)
returns boolean language sql stable set search_path = ''
as $$
  select (item.inventory_visibility is null and item.status = 'approved')
    or (item.inventory_visibility = 'public' and (
      item.status = 'approved'
      or (item.status = 'draft' and item.category not in ('historic-paper', 'coins-and-medals', 'cultural-property'))
    ));
$$;
revoke all on function auction_private.catalog_inventory_is_visible(public.catalog_items)
  from public, anon, authenticated;

alter policy "Edit own draft or requested changes" on public.catalog_items
  using (
    seller_id = (select auth.uid()) and status in ('draft', 'changes_requested')
    and inventory_visibility is distinct from 'archived'
    and (select auction_private.is_confirmed_member())
  );

alter policy "Public reads approved listings in published verified stores" on public.catalog_items
  using (status = 'approved' and store_id is not null and public.is_public_auction_store(store_id)
    and coalesce(inventory_visibility, 'public') = 'public');

create function public.set_catalog_item_visibility(target_item uuid, next_visibility text)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  item public.catalog_items;
begin
  if next_visibility is null or next_visibility not in ('private', 'public', 'archived')
    or not auction_private.is_confirmed_member() then return false;
  end if;
  select * into item from public.catalog_items where id = target_item and seller_id = (select auth.uid()) for update;
  if not found or item.status = 'pending_review' then return false; end if;

  if next_visibility = 'public' then
    if item.inventory_visibility = 'archived' then return false; end if;
    item.inventory_visibility := 'public';
    if not coalesce(auction_private.catalog_inventory_is_visible(item), false) then return false; end if;
  end if;
  if next_visibility = 'archived' and exists (
    select 1 from auction_private.auctions where catalog_item_id = target_item and published
      and state = 'pending' and ends_at > statement_timestamp()
  ) then return false; end if;

  update public.catalog_items set inventory_visibility = next_visibility where id = target_item;
  return true;
end;
$$;
revoke all on function public.set_catalog_item_visibility(uuid, text) from public, anon, authenticated;
grant execute on function public.set_catalog_item_visibility(uuid, text) to authenticated;

create function public.reorder_catalog_item_image(target_item uuid, image_name text, move_by integer)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  item public.catalog_items;
  ordered text[];
  current_position integer;
  next_position integer;
begin
  if move_by is null or move_by not in (-1, 1) or not auction_private.is_confirmed_member() then
    return false;
  end if;
  select * into item from public.catalog_items where id = target_item and seller_id = (select auth.uid())
    and status in ('draft', 'changes_requested') and inventory_visibility is distinct from 'archived' for update;
  if not found then return false; end if;

  select array_agg(split_part(object.name, '/', 3)
    order by array_position(item.image_order, split_part(object.name, '/', 3)), object.created_at, object.name)
  into ordered
  from storage.objects as object
  where object.bucket_id = 'catalog-draft-images'
    and storage.foldername(object.name) = array[item.seller_id::text, item.id::text];

  current_position := array_position(ordered, image_name);
  if current_position is null then return false; end if;
  next_position := current_position + move_by;
  if next_position not between 1 and cardinality(ordered) then return true; end if;
  ordered[current_position] := ordered[next_position];
  ordered[next_position] := image_name;
  update public.catalog_items set image_order = ordered where id = target_item;
  return true;
end;
$$;
revoke all on function public.reorder_catalog_item_image(uuid, text, integer) from public, anon, authenticated;
grant execute on function public.reorder_catalog_item_image(uuid, text, integer) to authenticated;

-- Only objects belonging to a publicly visible item can be signed by visitors.
create function public.can_read_member_item_image(object_name text)
returns boolean language sql stable security definer set search_path = ''
as $$
  select cardinality(storage.foldername(object_name)) = 2 and exists (
    select 1
    from public.catalog_items as item
    join public.personal_stores as store on store.user_id = item.seller_id
    join public.profiles as profile on profile.user_id = item.seller_id
    where item.id::text = (storage.foldername(object_name))[2]
      and item.seller_id::text = (storage.foldername(object_name))[1]
      and store.is_public and profile.username is not null
      and auction_private.catalog_inventory_is_visible(item)
  );
$$;
revoke all on function public.can_read_member_item_image(text) from public, anon, authenticated;
grant execute on function public.can_read_member_item_image(text) to anon, authenticated;

create policy "Read visible member inventory images" on storage.objects
  for select to anon, authenticated using (
    bucket_id = 'catalog-draft-images' and public.can_read_member_item_image(name)
  );

create function public.read_public_member_item(target_username text, target_item uuid)
returns jsonb language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'id', item.id, 'title', item.title, 'description', item.description, 'category', item.category,
    'photoFolder', item.seller_id::text || '/' || item.id::text, 'imageOrder', item.image_order,
    'auctionSlug', (
      select auction.slug from auction_private.auctions as auction
      where auction.catalog_item_id = item.id and auction.seller_id = item.seller_id
        and auction.published and auction.state = 'pending' and auction.ends_at > statement_timestamp()
      order by auction.starts_at, auction.id
      limit 1
    )
  )
  from public.catalog_items as item
  join public.personal_stores as store on store.user_id = item.seller_id
  join public.profiles as profile on profile.user_id = item.seller_id
  where item.id = target_item and store.is_public and profile.username = target_username
    and auction_private.catalog_inventory_is_visible(item)
    and target_username not in ('account', 'admin', 'api', 'auctions', 'auth', 'catalog',
      'profile', 'robots', 'sitemap', 'stores', 'theme');
$$;
revoke all on function public.read_public_member_item(text, uuid) from public, anon, authenticated;
grant execute on function public.read_public_member_item(text, uuid) to anon, authenticated;

create or replace function public.transition_catalog_item(
  item_id uuid, next_status text, review_note text default '', expected_revision integer default null
)
returns boolean
language sql
security definer
set search_path = ''
as $$
  with eligible as (
    select item.id, item.status
    from public.catalog_items as item
    where item.id = item_id
      and char_length(btrim(coalesce(review_note, ''))) <= 1000
      and (
        (
          next_status = 'pending_review'
          and item.status in ('draft', 'changes_requested')
          and item.inventory_visibility is distinct from 'archived'
          and item.seller_id = (select auth.uid())
          and btrim(coalesce(review_note, '')) = ''
          and (select auction_private.is_confirmed_member())
        ) or (
          next_status in ('approved', 'changes_requested', 'rejected')
          and item.status = 'pending_review'
          and item.review_revision = expected_revision
          and item.seller_id <> (select auth.uid())
          and (select public.has_pilot_scope('review_catalog'))
        )
      )
    for update
  ), changed as (
    update public.catalog_items as item
    set status = next_status,
        review_revision = item.review_revision + case when next_status = 'pending_review' then 1 else 0 end
    from eligible where item.id = eligible.id
    returning item.id, eligible.status as previous_status
  ), audited as (
    insert into public.catalog_item_reviews (item_id, actor_id, previous_status, status, note)
    select id, (select auth.uid()), previous_status, next_status, btrim(coalesce(review_note, ''))
    from changed returning id
  )
  select exists (select 1 from audited);
$$;

create or replace function public.can_write_catalog_image(object_name text)
returns boolean
language sql
volatile
security definer
set search_path = ''
as $$
  select cardinality(storage.foldername(object_name)) = 2 and exists (
    select 1 from public.catalog_items as item
    where item.id = case when (storage.foldername(object_name))[2] ~
      '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$'
      then ((storage.foldername(object_name))[2])::uuid end
      and item.seller_id::text = (storage.foldername(object_name))[1]
      and item.seller_id = (select auth.uid())
      and item.status in ('draft', 'changes_requested')
      and item.inventory_visibility is distinct from 'archived'
      and (select auction_private.is_confirmed_member())
    for share of item
  );
$$;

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
        where item.seller_id = profile.user_id and auction_private.catalog_inventory_is_visible(item)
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
