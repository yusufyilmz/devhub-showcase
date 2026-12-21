create table private.pageforge_collections (
  site_id uuid not null,
  owner_id uuid not null,
  slug text not null,
  kind text not null check (kind in ('post', 'product', 'property')),
  title text not null,
  page_ids uuid[] not null,
  revision integer not null default 1,
  primary key (site_id, slug),
  foreign key (site_id, owner_id) references public.sites(id, owner_id) on delete cascade
);

create table private.pageforge_entries (
  site_id uuid not null,
  collection text not null,
  slug text not null,
  revision integer not null default 1,
  document jsonb not null,
  primary key (site_id, collection, slug),
  foreign key (site_id, collection) references private.pageforge_collections(site_id, slug) on delete cascade
);

create table private.pageforge_release_collections (
  release_id uuid not null references private.pageforge_releases(id) on delete cascade,
  slug text not null,
  kind text not null,
  title text not null,
  page_ids uuid[] not null,
  primary key (release_id, slug)
);

create table private.pageforge_release_entries (
  release_id uuid not null,
  collection text not null,
  slug text not null,
  document jsonb not null,
  primary key (release_id, collection, slug),
  foreign key (release_id, collection) references private.pageforge_release_collections(release_id, slug) on delete cascade
);

revoke all on private.pageforge_collections, private.pageforge_entries,
  private.pageforge_release_collections, private.pageforge_release_entries from public, anon, authenticated;
create trigger pageforge_collection_write_gate before insert or update on private.pageforge_collections
  for each row execute function private.pageforge_check_draft_writes();

create function private.pageforge_check_collection_path() returns trigger
language plpgsql set search_path = '' as $$
begin
  if exists (select 1 from private.pageforge_collections where site_id = new.site_id and slug = new.slug) then
    raise exception 'Path is reserved by a collection' using errcode = '23505';
  end if;
  return new;
end;
$$;

create trigger pageforge_check_collection_path before insert or update of slug on public.site_pages
  for each row execute function private.pageforge_check_collection_path();

create function private.pageforge_entry_valid(input jsonb, kind text) returns boolean
language plpgsql immutable set search_path = '' as $$
declare
  allowed text[] := array['title','summary','body','tags','status'];
begin
  if jsonb_typeof(input) is distinct from 'object' then return false; end if;
  allowed := allowed || case kind
    when 'post' then array['byline']
    when 'product' then array['availability','price']
    when 'property' then array['availability','price','location']
  end;
  if input - allowed <> '{}'::jsonb
    or jsonb_typeof(input->'title') is distinct from 'string'
    or length(btrim(input->>'title')) not between 1 and 120
    or jsonb_typeof(input->'summary') is distinct from 'string' or length(input->>'summary') > 400
    or jsonb_typeof(input->'body') is distinct from 'string' or length(input->>'body') > 12000
    or jsonb_typeof(input->'tags') is distinct from 'array'
    or not coalesce(input->>'status' in ('draft','published','withdrawn'), false)
  then return false; end if;
  if jsonb_array_length(input->'tags') > 10 or exists (
    select 1 from jsonb_array_elements(input->'tags') tag
    where jsonb_typeof(tag) <> 'string' or (tag #>> '{}') !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
      or length(tag #>> '{}') > 32
  ) then return false; end if;
  if input ? 'byline' and (jsonb_typeof(input->'byline') <> 'string' or length(input->>'byline') > 120)
    or input ? 'location' and (jsonb_typeof(input->'location') <> 'string' or length(input->>'location') > 120)
    or kind <> 'post' and not coalesce(input->>'availability' in ('available','unavailable','inquiry'), false)
  then return false; end if;
  if input ? 'price' then
    if jsonb_typeof(input->'price') <> 'object' or input->'price' - array['amount','currency'] <> '{}'::jsonb
      or not coalesce(input#>>'{price,currency}' in ('EUR','GBP','USD','TRY'), false)
      or jsonb_typeof(input#>'{price,amount}') is distinct from 'number'
    then return false; end if;
    if (input#>>'{price,amount}')::numeric not between 0 and 1000000000 then return false; end if;
  end if;
  return true;
end;
$$;

create function public.pageforge_write_collection(
  target_site uuid, collection_slug text, entry_slug text, expected_revision integer, input jsonb
) returns integer
language plpgsql security definer set search_path = '' as $$
declare
  site public.sites := private.lock_pageforge_site(target_site);
  draft_collection private.pageforge_collections;
  draft_entry private.pageforge_entries;
  selected uuid[];
  capacity integer;
begin
  entry_slug := nullif(entry_slug, '');
  if collection_slug is null or collection_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(collection_slug) > 64
    or (entry_slug is not null and (entry_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(entry_slug) > 64))
    or expected_revision is null or expected_revision < 0
  then raise exception 'Invalid collection route or revision' using errcode = '22023'; end if;

  select * into draft_collection from private.pageforge_collections
    where site_id = target_site and slug = collection_slug;

  if entry_slug is null then
    if coalesce(draft_collection.revision, 0) <> expected_revision then
      raise exception 'Collection has changed' using errcode = '40001';
    end if;
    if jsonb_typeof(input) is distinct from 'object' or input - array['kind','title','pageIds'] <> '{}'::jsonb
      or jsonb_typeof(input->'title') is distinct from 'string' or length(btrim(input->>'title')) not between 1 and 120
      or not coalesce(input->>'kind' in ('post','product','property'), false)
      or (draft_collection.kind is not null and draft_collection.kind <> input->>'kind')
      or jsonb_typeof(input->'pageIds') is distinct from 'array'
    then raise exception 'Invalid collection' using errcode = '22023'; end if;
    if jsonb_array_length(input->'pageIds') > 50 then raise exception 'Too many page bindings' using errcode = '22023'; end if;
    select coalesce(array_agg(page.id order by page.id), '{}'::uuid[]) into selected
    from public.site_pages page where page.site_id = target_site and page.archived_at is null
      and (input->'pageIds') ? page.id::text;
    if cardinality(selected) <> jsonb_array_length(input->'pageIds') then
      raise exception 'Bindings must belong to the site' using errcode = '22023';
    end if;
    if exists (select 1 from public.site_pages where site_id = target_site and slug = collection_slug)
      or exists (select 1 from private.pageforge_path_claims where site_id = target_site and path = collection_slug)
    then raise exception 'Path is reserved by an authored page' using errcode = '23505'; end if;
    if draft_collection.revision is null and (select count(*) from private.pageforge_collections where site_id = target_site) >= 12 then
      raise exception 'Collection capacity reached' using errcode = 'PFG01';
    end if;
    insert into private.pageforge_collections(site_id, owner_id, slug, kind, title, page_ids)
      values (target_site, site.owner_id, collection_slug, input->>'kind', btrim(input->>'title'), selected)
    on conflict (site_id, slug) do update
      set title = excluded.title, page_ids = excluded.page_ids, revision = expected_revision + 1;
  else
    if draft_collection.revision is null then raise exception 'Collection not found' using errcode = 'P0002'; end if;
    if private.pageforge_entry_valid(input, draft_collection.kind) is not true then
      raise exception 'Invalid collection entry' using errcode = '22023';
    end if;
    select * into draft_entry from private.pageforge_entries
      where site_id = target_site and collection = collection_slug and slug = entry_slug;
    if coalesce(draft_entry.revision, 0) <> expected_revision then
      raise exception 'Entry has changed' using errcode = '40001';
    end if;
    -- Fire the rollout guard for entry writes as well, without invalidating the collection form revision.
    update private.pageforge_collections set revision = revision where site_id = target_site and slug = collection_slug;
    capacity := case when (private.pageforge_capacity_for(site.owner_id)).plan = 'pro' then 500 else 30 end;
    if (draft_entry.revision is null and (select count(*) from private.pageforge_entries where site_id = target_site) >= 500)
      or (input->>'status' <> 'withdrawn' and coalesce(draft_entry.document->>'status','withdrawn') = 'withdrawn'
        and (select count(*) from private.pageforge_entries where site_id = target_site and document->>'status' <> 'withdrawn') >= capacity)
    then raise exception 'Collection entry capacity reached' using errcode = 'PFG01'; end if;
    insert into private.pageforge_entries(site_id, collection, slug, document)
      values (target_site, collection_slug, entry_slug, input)
    on conflict (site_id, collection, slug) do update set document = excluded.document, revision = expected_revision + 1;
  end if;
  -- The existing review token includes release_epoch. The lock keeps the token and projection in sync.
  update public.sites set release_epoch = release_epoch + 1 where id = target_site;
  return expected_revision + 1;
end;
$$;

create function public.pageforge_collection_drafts(target_site uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('slug', item.slug, 'kind', item.kind, 'title', item.title,
    'pageIds', item.page_ids, 'revision', item.revision, 'entries', entries.items) order by item.slug), '[]'::jsonb)
  from private.pageforge_collections item
  join public.sites site on site.id = item.site_id and site.owner_id = auth.uid() and site.archived_at is null
  cross join lateral (
    select coalesce(jsonb_agg(entry.document || jsonb_build_object('slug', entry.slug, 'revision', entry.revision)
      order by entry.slug), '[]'::jsonb) items
    from private.pageforge_entries entry where entry.site_id = item.site_id and entry.collection = item.slug
  ) entries
  where item.site_id = target_site
$$;

create function private.pageforge_snapshot_collections() returns trigger
language plpgsql set search_path = '' as $$
begin
  insert into private.pageforge_release_collections(release_id, slug, kind, title, page_ids)
    select new.id, slug, kind, title, page_ids from private.pageforge_collections where site_id = new.site_id;
  insert into private.pageforge_release_entries(release_id, collection, slug, document)
    select new.id, collection, slug, document - 'status' from private.pageforge_entries
    where site_id = new.site_id and document->>'status' = 'published';
  return new;
end;
$$;

create trigger pageforge_snapshot_collections after insert on private.pageforge_releases
  for each row execute function private.pageforge_snapshot_collections();

create function private.pageforge_collection_projection(
  target_release uuid, collection_slug text, entry_slug text, target_page uuid, filter_tag text, page_number integer, page_size integer
) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object('slug', item.slug, 'title', item.title, 'kind', item.kind, 'page', page_number,
    'total', matched.total, 'entries', matched.entries, 'tags', tags.items)
  from private.pageforge_release_collections item
  cross join lateral (
    select coalesce(jsonb_agg(paged.document order by paged.slug), '[]'::jsonb) entries,
      coalesce(max(paged.total), 0) total
    from (
      select entry.slug, count(*) over () total,
        jsonb_build_object('slug', entry.slug) || case when entry_slug is null then entry.document - 'body' else entry.document end document
      from private.pageforge_release_entries entry
      where entry.release_id = item.release_id and entry.collection = item.slug
        and (entry_slug is null or entry.slug = entry_slug)
        and (filter_tag = '' or entry.document->'tags' ? filter_tag)
      order by entry.slug
      limit page_size offset (page_number - 1) * page_size
    ) paged
  ) matched
  cross join lateral (
    select coalesce(jsonb_agg(tag order by tag), '[]'::jsonb) items from (
      select distinct jsonb_array_elements_text(entry.document->'tags') as tag
      from private.pageforge_release_entries entry where entry.release_id = item.release_id and entry.collection = item.slug
      order by tag limit 50
    ) names
  ) tags
  where item.release_id = target_release and item.slug = collection_slug
    and (target_page is null or target_page = any(item.page_ids))
    and (entry_slug is null or matched.total > 0)
$$;

create function public.pageforge_read_collection(
  target_handle text, collection_slug text, entry_slug text default null, target_page uuid default null,
  filter_tag text default '', page_number integer default 1
) returns jsonb
language sql stable security definer set search_path = '' as $$
  select private.pageforge_collection_projection(site.active_release_id, collection_slug, entry_slug,
    target_page, left(coalesce(filter_tag,''), 32), greatest(1, least(42, page_number)), 12)
    || jsonb_build_object('settings', release.settings)
  from public.sites site
  join private.pageforge_releases release on release.id = site.active_release_id
  where site.handle = target_handle and site.archived_at is null
$$;

revoke all on function private.pageforge_check_collection_path(), private.pageforge_entry_valid(jsonb,text),
  private.pageforge_snapshot_collections(), private.pageforge_collection_projection(uuid,text,text,uuid,text,integer,integer),
  public.pageforge_write_collection(uuid,text,text,integer,jsonb), public.pageforge_collection_drafts(uuid),
  public.pageforge_read_collection(text,text,text,uuid,text,integer) from public, anon, authenticated;
grant execute on function public.pageforge_write_collection(uuid,text,text,integer,jsonb),
  public.pageforge_collection_drafts(uuid) to authenticated;
grant execute on function public.pageforge_read_collection(text,text,text,uuid,text,integer) to anon, authenticated;

create or replace function public.pageforge_read_release(target_handle text, target_path text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('settings', release.settings, 'path', page.path, 'id', page.page_id,
                            'content', page.content, 'routes', routes.items, 'collections', collections.items)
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
  cross join lateral (
    select coalesce(jsonb_agg(private.pageforge_collection_projection(release.id, item.slug, null,
      page.page_id, '', 1, 6) order by item.slug), '[]'::jsonb) items
    from private.pageforge_release_collections item
    where item.release_id = release.id and page.page_id = any(item.page_ids)
  ) collections
  where site.handle = target_handle and site.archived_at is null
  order by (page.path = target_path) desc limit 1
$$;

create or replace function public.pageforge_release_review(target_site uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select private.pageforge_review(target_site) || jsonb_build_object('collections', coalesce((
    select jsonb_agg(jsonb_build_object('slug', item.slug, 'title', item.title, 'published', (
      select count(*) from private.pageforge_entries entry where entry.site_id = item.site_id
        and entry.collection = item.slug and entry.document->>'status' = 'published'
    )) order by item.slug)
    from private.pageforge_collections item where item.site_id = target_site and item.owner_id = auth.uid()
  ), '[]'::jsonb))
$$;
