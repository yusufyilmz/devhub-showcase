-- Site translations are authored pages linked by ID in the released settings snapshot.
alter table public.sites drop constraint sites_settings_check;
alter table public.sites
  add constraint sites_settings_check check ((
    jsonb_typeof(settings) = 'object' and settings->'schemaVersion' = '1'::jsonb
    and jsonb_typeof(settings->'title') = 'string' and length(settings->>'title') between 1 and 120
    and settings->>'theme' in ('system', 'light', 'dark')
    and jsonb_typeof(settings->'homePageId') in ('null', 'string')
    and jsonb_typeof(settings->'navigation') = 'array'
    and (not settings ? 'footer' or (jsonb_typeof(settings->'footer') = 'string' and length(settings->>'footer') <= 300))
    and (not settings ? 'language' or (length(settings->>'language') <= 35 and settings->>'language' ~ '^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$'))
    and settings - array['schemaVersion','title','theme','language','homePageId','navigation','footer','translations'] = '{}'::jsonb
  ) is true);

create function private.pageforge_check_translations() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  entries jsonb := new.settings->'translations';
  default_locale text := split_part(coalesce(new.settings->>'language', 'en'), '-', 1);
begin
  if entries is null then return new; end if;
  if jsonb_typeof(entries) is distinct from 'array' or jsonb_array_length(entries) > 50 then
    raise exception 'Invalid translations' using errcode = '22023';
  end if;
  if exists (
    select 1 from jsonb_array_elements(entries) item
    where jsonb_typeof(item) is distinct from 'object'
      or item - array['sourcePageId','pageId','locale'] <> '{}'::jsonb
      or not coalesce(item->>'locale' in ('en','tr') and item->>'locale' <> default_locale, false)
      or item->>'pageId' = new.settings->>'homePageId'
      or exists (select 1 from public.site_pages page where page.site_id = new.id
        and page.slug = item->>'locale' and page.archived_at is null)
      or exists (select 1 from private.pageforge_collections collection where collection.site_id = new.id
        and collection.slug = item->>'locale')
      or not exists (select 1 from public.site_pages page where page.id::text = item->>'sourcePageId'
        and page.site_id = new.id and page.owner_id = new.owner_id)
      or not exists (select 1 from public.site_pages page where page.id::text = item->>'pageId'
        and page.site_id = new.id and page.owner_id = new.owner_id)
      or exists (select 1 from jsonb_array_elements(entries) row
        where row->>'pageId' = item->>'sourcePageId')
  ) or (select count(distinct item->>'pageId') from jsonb_array_elements(entries) item) <> jsonb_array_length(entries)
    or (select count(distinct (item->>'sourcePageId', item->>'locale')) from jsonb_array_elements(entries) item) <> jsonb_array_length(entries)
  then
    raise exception 'Translations must link distinct pages in this site' using errcode = '22023';
  end if;
  return new;
end $$;

create trigger pageforge_check_translations before insert or update of settings on public.sites
  for each row execute function private.pageforge_check_translations();

revoke all on function private.pageforge_check_translations() from public, anon, authenticated;

create function private.pageforge_check_reserved_path() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and old.slug = new.slug then return new; end if;
  if new.slug in ('en','tr','access','chat','edit','homepage','review','studio') then
    raise exception 'Path is reserved' using errcode = '23505';
  end if;
  return new;
end $$;

create trigger site_pages_reserved_path before insert or update of slug on public.site_pages
  for each row execute function private.pageforge_check_reserved_path();
create trigger collections_reserved_path before insert or update of slug on private.pageforge_collections
  for each row execute function private.pageforge_check_reserved_path();

create function private.pageforge_release_routes(target_release uuid)
returns table(id uuid, stored_path text, path text, title text, source_id uuid, locale text)
language sql stable set search_path = '' as $$
  select page.page_id, page.path,
    case when source.page_id is null then page.path
      else translation->>'locale' || case when source.path = '' then '' else '/' || source.path end end,
    page.content#>>'{document,title}', coalesce(source.page_id, page.page_id),
    case when source.page_id is null then coalesce(release.settings->>'language','en')
      else translation->>'locale' end
  from private.pageforge_releases release
  join private.pageforge_release_pages page on page.release_id = release.id
  left join lateral jsonb_array_elements(coalesce(release.settings->'translations','[]'::jsonb)) translation
    on translation->>'pageId' = page.page_id::text
  left join private.pageforge_release_pages source on source.release_id = release.id
    and source.page_id::text = translation->>'sourcePageId'
  where release.id = target_release and (translation is null or source.page_id is not null)
$$;

revoke all on function private.pageforge_release_routes(uuid) from public, anon, authenticated;

create or replace function public.pageforge_read_release(target_handle text, target_path text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('settings', release.settings, 'path', route.path, 'id', page.page_id,
    'handle', site.handle, 'locale', route.locale, 'alternates', routes.alternates,
    'content', page.content, 'routes', routes.items, 'collections', collections.items)
  from public.sites site
  join private.pageforge_releases release on release.id = site.active_release_id and release.site_id = site.id
  left join private.pageforge_path_claims alias on alias.site_id = site.id and alias.path =
    case when split_part(target_path, '/', 1) in ('en', 'tr') and strpos(target_path, '/') > 0
      then split_part(target_path, '/', 2) else target_path end
  join lateral private.pageforge_release_routes(release.id) route on
    route.path = target_path
    or (target_path <> '' and route.stored_path = target_path)
    or (strpos(target_path, '/') = 0 and route.id = alias.page_id)
    or (strpos(target_path, '/') > 0 and route.locale = split_part(target_path, '/', 1)
      and route.id <> route.source_id and route.source_id = alias.page_id)
  join private.pageforge_release_pages page on page.release_id = release.id and page.page_id = route.id
  cross join lateral (
    select jsonb_agg(jsonb_build_object('id', item.id, 'path', item.path, 'title', item.title,
      'sourceId', item.source_id, 'locale', item.locale) order by item.path) items,
      case when count(*) filter (where item.source_id = route.source_id) > 1 then
        jsonb_object_agg(item.locale, item.path) filter (where item.source_id = route.source_id)
        else '{}'::jsonb end alternates
    from private.pageforge_release_routes(release.id) item
  ) routes
  cross join lateral (
    select coalesce(jsonb_agg(private.pageforge_collection_projection(release.id, item.slug, null,
      page.page_id, '', 1, 6) order by item.slug), '[]'::jsonb) items
    from private.pageforge_release_collections item
    where item.release_id = release.id and page.page_id = any(item.page_ids)
  ) collections
  where site.id = private.pageforge_site_for_handle(target_handle)
    and site.handle is not null and site.archived_at is null
  order by (route.path = target_path) desc, (route.stored_path = target_path) desc limit 1
$$;

create or replace function public.pageforge_public_paths() returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('handle', site.handle, 'path', route.path)
    order by site.handle, route.path), '[]'::jsonb)
  from public.sites site
  cross join lateral private.pageforge_release_routes(site.active_release_id) route
  where site.handle is not null and site.archived_at is null
$$;

create or replace function public.pageforge_read_collection(
  target_handle text, collection_slug text, entry_slug text default null, target_page uuid default null,
  filter_tag text default '', page_number integer default 1
) returns jsonb
language sql stable security definer set search_path = '' as $$
  select private.pageforge_collection_projection(site.active_release_id, collection_slug, entry_slug,
    target_page, left(coalesce(filter_tag,''), 32), greatest(1, least(42, page_number)), 12)
    || jsonb_build_object('settings', release.settings, 'handle', site.handle)
  from public.sites site
  join private.pageforge_releases release on release.id = site.active_release_id
  where site.id = private.pageforge_site_for_handle(target_handle)
    and site.handle is not null and site.archived_at is null
$$;

