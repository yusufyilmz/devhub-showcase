create table private.pageforge_releases (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null,
  owner_id uuid not null,
  settings jsonb not null,
  created_at timestamptz not null default now(),
  generation integer not null,
  unique (site_id, id),
  unique (site_id, generation),
  foreign key (site_id, owner_id) references public.sites(id, owner_id) on delete cascade
);

create table private.pageforge_release_pages (
  release_id uuid not null references private.pageforge_releases(id) on delete cascade,
  page_id uuid not null,
  path text not null,
  content jsonb not null,
  primary key (release_id, path),
  unique (release_id, page_id)
);

create table private.pageforge_release_assets (
  release_id uuid not null references private.pageforge_releases(id) on delete cascade,
  asset_id uuid not null references private.pageforge_assets(id) on delete cascade,
  primary key (release_id, asset_id)
);

-- A path claim points straight to a stable page ID. An alias never points to another alias.
create table private.pageforge_path_claims (
  site_id uuid not null references public.sites(id) on delete cascade,
  path text not null check (path <> ''),
  page_id uuid not null,
  primary key (site_id, path)
);

create table private.pageforge_release_requests (
  site_id uuid not null references public.sites(id) on delete cascade,
  request_id uuid not null,
  review_token text not null,
  operation text not null,
  restore_id uuid,
  result jsonb not null,
  primary key (site_id, request_id)
);

-- Retain the source section body so publication review can detect unchanged starter copy.
create table private.pageforge_samples (
  section_id uuid primary key references public.site_sections(id) on delete cascade,
  original jsonb not null
);

alter table public.sites add column release_epoch integer not null default 0;
alter table public.sites add column active_release_id uuid;
alter table public.sites add constraint pageforge_active_release
  foreign key (id, active_release_id) references private.pageforge_releases(site_id, id);

revoke all on private.pageforge_releases, private.pageforge_release_pages, private.pageforge_release_assets,
  private.pageforge_path_claims, private.pageforge_release_requests, private.pageforge_samples from public, anon, authenticated;

create function private.pageforge_review(target_site uuid) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'handle', site.handle, 'settings', site.settings, 'active', site.active_release_id,
    'pages', draft.pages, 'unapprovedImages', images.unapproved, 'samples', sample.labels,
    'token', md5(jsonb_build_array(site.release_epoch, site.settings, draft.pages, images.unapproved, sample.labels)::text),
    'history', history.items
  )
  from public.sites site
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object(
      'id', page.id, 'slug', page.slug, 'revision', page.revision, 'title', page.document->>'title',
      'visible', exists (select 1 from jsonb_array_elements(page.document->'placements') entry where entry->'visible' = 'true'::jsonb)
    ) order by page.slug), '[]'::jsonb) pages
    from public.site_pages page where page.site_id = site.id and page.archived_at is null
  ) draft
  cross join lateral (
    select count(*) unapproved from public.site_pages page
    cross join lateral jsonb_array_elements(page.document->'placements') entry
    join public.site_sections section on section.id = (entry->>'sectionId')::uuid and section.page_id = page.id
    left join private.pageforge_assets asset on asset.id = (section.document#>>'{image,assetId}')::uuid
      and asset.site_id = site.id and asset.owner_id = site.owner_id
    where page.site_id = site.id and page.archived_at is null and entry->'visible' = 'true'::jsonb
      and section.document ? 'image' and (asset.approved_at is null or asset.revoked_at is not null)
  ) images
  cross join lateral (
    select coalesce(jsonb_agg(page.document->>'title' order by page.slug, section.id), '[]'::jsonb) labels
    from private.pageforge_samples sample
    join public.site_sections section on section.id = sample.section_id and section.document = sample.original
    join public.site_pages page on page.id = section.page_id and page.archived_at is null
    where section.site_id = site.id and exists (
      select 1 from jsonb_array_elements(page.document->'placements') entry
      where entry->>'sectionId' = section.id::text and entry->'visible' = 'true'::jsonb
    )
  ) sample
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object('id', id, 'createdAt', created_at, 'number', generation)
      order by generation desc), '[]'::jsonb) items
    from (select id, created_at, generation from private.pageforge_releases where site_id = site.id order by generation desc limit 20) recent
  ) history
  where site.id = target_site and site.owner_id = auth.uid() and site.archived_at is null
$$;

create function public.pageforge_release_review(target_site uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select private.pageforge_review(target_site)
$$;

create function private.pageforge_publish(target_site uuid, owner uuid, next_epoch integer, review jsonb) returns uuid
language plpgsql set search_path = '' as $$
declare
  release uuid;
  home uuid := (review#>>'{settings,homePageId}')::uuid;
begin
  if not exists (select 1 from jsonb_array_elements(review->'pages') page
    where page->>'id' = home::text and page->'visible' = 'true'::jsonb) then
    raise exception 'Add a visible section to the homepage' using errcode = '22023';
  end if;
  if (review->>'unapprovedImages')::integer > 0 then
    raise exception 'Approve or remove visible images before publishing' using errcode = '22023';
  end if;

  if exists (
    select 1 from public.site_pages page join private.pageforge_path_claims claim
    on claim.site_id = target_site and claim.path = page.slug and claim.page_id <> page.id
    where page.site_id = target_site and page.archived_at is null and page.id <> home
  ) then raise exception 'A slug is reserved by an earlier release' using errcode = '23505'; end if;

  insert into private.pageforge_releases(site_id, owner_id, settings, generation)
    values (target_site, owner, review->'settings', next_epoch) returning id into release;

  insert into private.pageforge_release_pages(release_id, page_id, path, content)
  select release, page.id, case when page.id = home then '' else page.slug end,
    jsonb_build_object('document', jsonb_set(page.document, '{placements}', projected.placements),
                       'sections', projected.sections)
  from public.site_pages page
  cross join lateral (
    select coalesce(jsonb_agg(item.entry order by item.position), '[]'::jsonb) placements,
           coalesce(jsonb_agg(jsonb_build_object('id', section.id, 'document', section.document)
             order by item.position), '[]'::jsonb) sections
    from jsonb_array_elements(page.document->'placements') with ordinality item(entry, position)
    join public.site_sections section on section.id = (item.entry->>'sectionId')::uuid
      and section.page_id = page.id and section.site_id = target_site and section.owner_id = owner
    where item.entry->'visible' = 'true'::jsonb
  ) projected
  where page.site_id = target_site and page.owner_id = owner and page.archived_at is null;

  insert into private.pageforge_release_assets(release_id, asset_id)
  select distinct release, (section#>>'{document,image,assetId}')::uuid
  from private.pageforge_release_pages page
  cross join lateral jsonb_array_elements(page.content->'sections') section
  where page.release_id = release and section#>'{document,image}' is not null;

  insert into private.pageforge_path_claims(site_id, path, page_id)
  select target_site, path, page_id from private.pageforge_release_pages
  where release_id = release and path <> '' on conflict (site_id, path) do nothing;
  return release;
end;
$$;

create function public.pageforge_change_release(
  target_site uuid, change_kind text, review_token text, change_request uuid, restore_release uuid default null
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  site public.sites%rowtype;
  previous private.pageforge_release_requests%rowtype;
  review jsonb;
  next_release uuid;
  next_epoch integer;
  outcome jsonb;
begin
  site := private.lock_pageforge_site(target_site);
  select * into previous from private.pageforge_release_requests where site_id = target_site and request_id = change_request;
  if found then
    if previous.review_token is distinct from review_token or previous.operation is distinct from change_kind
      or previous.restore_id is distinct from restore_release then
      raise exception 'Request ID already used' using errcode = '23505';
    end if;
    return previous.result;
  end if;

  review := private.pageforge_review(target_site);
  if review->>'token' is distinct from review_token then
    raise exception 'The reviewed site has changed' using errcode = '40001';
  end if;
  next_epoch := site.release_epoch + 1;

  case change_kind
    when 'publish' then next_release := private.pageforge_publish(target_site, site.owner_id, next_epoch, review);
    when 'withdraw' then next_release := null;
    when 'restore' then
      if not exists (select 1 from private.pageforge_releases where id = restore_release and site_id = target_site)
        or exists (
          select 1 from private.pageforge_release_pages saved
          where saved.release_id = restore_release and not exists (
            select 1 from public.site_pages draft where draft.id = saved.page_id
              and draft.site_id = target_site and draft.archived_at is null
          )
        ) or exists (
          select 1 from private.pageforge_release_assets item
          join private.pageforge_assets asset on asset.id = item.asset_id
          where item.release_id = restore_release and (asset.approved_at is null or asset.revoked_at is not null)
        ) then raise exception 'This release is unavailable' using errcode = '22023'; end if;
      next_release := restore_release;
    else raise exception 'Unknown release operation' using errcode = '22023';
  end case;

  update public.sites set active_release_id = next_release, release_epoch = next_epoch where id = target_site;
  outcome := jsonb_build_object('releaseId', next_release);
  insert into private.pageforge_release_requests(site_id, request_id, review_token, operation, restore_id, result)
    values (target_site, change_request, review_token, change_kind, restore_release, outcome);
  return outcome;
end;
$$;

create function public.pageforge_read_release(target_handle text, target_path text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('settings', release.settings, 'path', page.path, 'id', page.page_id,
                            'content', page.content, 'routes', routes.items)
  from public.sites site
  join private.pageforge_releases release on release.id = site.active_release_id and release.site_id = site.id
  left join private.pageforge_path_claims alias on alias.site_id = site.id and alias.path = target_path
  join private.pageforge_release_pages page on page.release_id = release.id
    and (page.path = target_path or (target_path <> '' and page.page_id = alias.page_id))
  cross join lateral (
    select jsonb_agg(jsonb_build_object('id', item.page_id, 'path', item.path,
      'title', item.content#>>'{document,title}') order by item.path) items
    from private.pageforge_release_pages item where item.release_id = release.id
  ) routes
  where site.handle = target_handle and site.archived_at is null
  order by (page.path = target_path) desc limit 1
$$;

create function public.pageforge_public_paths() returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('handle', site.handle, 'path', page.path)
    order by site.handle, page.path), '[]'::jsonb)
  from public.sites site
  join private.pageforge_release_pages page on page.release_id = site.active_release_id
  where site.archived_at is null
$$;

create function public.pageforge_read_public_asset(target_handle text, target_asset uuid) returns text
language sql stable security definer set search_path = '' as $$
  select encode(asset.rendition, 'base64')
  from public.sites site
  join private.pageforge_release_assets item on item.release_id = site.active_release_id
  join private.pageforge_assets asset on asset.id = item.asset_id and asset.site_id = site.id
  where site.handle = target_handle and site.archived_at is null and item.asset_id = target_asset
    and asset.approved_at is not null and asset.revoked_at is null
$$;

revoke all on function private.pageforge_review(uuid), private.pageforge_publish(uuid, uuid, integer, jsonb),
  public.pageforge_release_review(uuid), public.pageforge_change_release(uuid, text, text, uuid, uuid),
  public.pageforge_read_release(text, text), public.pageforge_public_paths(),
  public.pageforge_read_public_asset(text, uuid) from public, anon, authenticated;
grant execute on function public.pageforge_release_review(uuid),
  public.pageforge_change_release(uuid, text, text, uuid, uuid) to authenticated;
grant execute on function public.pageforge_read_release(text, text),
  public.pageforge_public_paths(), public.pageforge_read_public_asset(text, uuid) to anon, authenticated;

-- A live page must be withdrawn before archiving its draft and freeing its slot.
create function private.pageforge_guard_live_archive() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if old.archived_at is null and new.archived_at is not null and exists (
    select 1 from public.sites site join private.pageforge_release_pages page
      on page.release_id = site.active_release_id
    where site.id = old.site_id and page.page_id = old.id
  ) then raise exception 'Withdraw the live site before archiving this page' using errcode = '22023'; end if;
  return new;
end;
$$;
revoke all on function private.pageforge_guard_live_archive() from public, anon, authenticated;
create trigger pageforge_guard_live_archive before update of archived_at on public.site_pages
  for each row execute function private.pageforge_guard_live_archive();

create function private.pageforge_bump_settings_revision() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.settings is distinct from old.settings then
    new.release_epoch := old.release_epoch + 1;
  end if;
  return new;
end;
$$;
revoke all on function private.pageforge_bump_settings_revision() from public, anon, authenticated;
create trigger pageforge_bump_settings_revision before update of settings on public.sites
  for each row execute function private.pageforge_bump_settings_revision();
