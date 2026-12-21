-- Only new releases use this projection. Old release rows stay byte-for-byte intact.
create function private.pageforge_visible_nodes(nodes jsonb) returns jsonb
language sql immutable set search_path = '' as $$
  select coalesce(jsonb_agg(case when node->>'kind'='group' then
    jsonb_set(node,'{children}',private.pageforge_visible_nodes(node->'children'))
    else node end order by position),'[]'::jsonb)
  from jsonb_array_elements(nodes) with ordinality n(node,position)
  where node->'enabled' is distinct from 'false'::jsonb
    and (node->'visibility' @> '{"desktop":false,"tablet":false,"phone":false}') is not true
$$;

create function private.pageforge_visible_section(doc jsonb) returns jsonb
language plpgsql immutable set search_path = '' as $$
declare part text;
begin
  if doc->>'kind'<>'composition' then return doc; end if;
  foreach part in array array['cover','header','footer','background'] loop
    if doc->part->'enabled'='false'::jsonb then doc:=doc-part;
    elsif doc->part->'showActions'='false'::jsonb then doc:=doc #- array[part,'actions']; end if;
  end loop;
  return jsonb_set(doc,'{content}',private.pageforge_visible_nodes(doc->'content'));
end $$;

create function private.pageforge_visible_page(draft jsonb) returns jsonb
language plpgsql immutable set search_path = '' as $$
declare
  row_data jsonb;
  col jsonb;
  slots jsonb;
  placements jsonb;
  groups jsonb:='[]';
  sections jsonb:='[]';
  item jsonb;
  ref jsonb;
begin
  for row_data in select value from jsonb_array_elements(draft#>'{document,groups}') loop
    slots:='[]';
    for col in select value from jsonb_array_elements(row_data->'slots') loop
      placements:='[]';
      for item in select value from jsonb_array_elements(col->'placements') loop
        if item->'visible'<>'true'::jsonb or item->'visibility' @> '{"desktop":false,"tablet":false,"phone":false}' then continue; end if;
        select s into strict ref from jsonb_array_elements(draft->'sections') s where s->'id'=item->'sectionId';
        sections:=sections || jsonb_set(ref,'{document}',private.pageforge_visible_section(ref->'document'));
        placements:=placements || item;
      end loop;
      slots:=slots || jsonb_set(col,'{placements}',placements);
    end loop;
    if jsonb_path_exists(slots,'$[*].placements[*]') then
      groups:=groups || jsonb_set(row_data,'{slots}',slots);
    end if;
  end loop;
  return jsonb_build_object('document',jsonb_set(draft->'document','{groups}',groups),'sections',sections);
end $$;

create or replace function private.pageforge_section_asset_ids(document jsonb) returns setof uuid
language sql immutable set search_path = '' as $$
  select distinct (a#>>'{}')::uuid from jsonb_path_query(document,'$.**.assetId') a
  union select (a#>>'{}')::uuid from jsonb_path_query(document,'$.**.backgroundAssetId') a
$$;

create function private.pageforge_review_pages(target_site uuid)
returns table(id uuid, slug text, revision integer, builder_revision integer, stale boolean, content jsonb)
language sql stable set search_path = '' as $$
  select page.id,page.slug,page.revision,b.revision,
    b.base_revision is not null and b.base_revision<>page.revision,
    case when b.revision is not null then private.pageforge_visible_page(b.document->'page')
    else jsonb_build_object('document',jsonb_set(page.document,'{placements}',projected.placements),
                           'sections',projected.sections) end
  from public.site_pages page
  left join private.pageforge_builder_records b on b.site_id=page.site_id and b.owner_id=page.owner_id
    and b.kind='page' and b.page_id=page.id
  cross join lateral (
    select coalesce(jsonb_agg(item.entry order by item.position),'[]'::jsonb) placements,
      coalesce(jsonb_agg(jsonb_build_object('id',s.id,'document',s.document) order by item.position),'[]'::jsonb) sections
    from jsonb_array_elements(page.document->'placements') with ordinality item(entry,position)
    join public.site_sections s on s.id=(item.entry->>'sectionId')::uuid
      and s.page_id=page.id and s.site_id=target_site and s.owner_id=page.owner_id
    where item.entry->'visible'='true'::jsonb
  ) projected
  where page.site_id=target_site and page.owner_id=auth.uid() and page.archived_at is null
$$;
revoke all on function private.pageforge_visible_nodes(jsonb),private.pageforge_visible_section(jsonb),
  private.pageforge_visible_page(jsonb),private.pageforge_review_pages(uuid) from public,anon,authenticated;

create or replace function private.pageforge_review(target_site uuid) returns jsonb
language sql stable set search_path = '' as $$
  with pages as materialized (select * from private.pageforge_review_pages(target_site))
  select jsonb_build_object(
    'handle', site.handle, 'settings', site.settings, 'active', site.active_release_id,
    'pages', draft.pages, 'unapprovedImages', images.unapproved, 'samples', sample.labels,
    'token', md5(jsonb_build_array(site.release_epoch,site.handle,site.settings,draft.pages,images.unapproved,sample.labels)::text),
    'history', history.items
  )
  from public.sites site
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object(
      'id', p.id,'slug',p.slug,'revision',p.revision,'builderRevision',p.builder_revision,'stale',p.stale,
      'title',p.content#>>'{document,title}','visible',jsonb_array_length(p.content->'sections')>0
    ) order by p.slug),'[]'::jsonb) pages from pages p
  ) draft
  cross join lateral (
    select count(*) unapproved from pages p
    cross join lateral private.pageforge_section_asset_ids(p.content) used(asset_id)
    left join private.pageforge_assets asset on asset.id=used.asset_id
      and asset.site_id=site.id and asset.owner_id=site.owner_id
    where asset.approved_at is null or asset.revoked_at is not null
  ) images
  cross join lateral (
    select coalesce(jsonb_agg(p.content#>>'{document,title}' order by p.slug,s.section_id),'[]'::jsonb) labels
    from pages p cross join lateral jsonb_array_elements(p.content->'sections') item
    join private.pageforge_samples s on s.section_id::text=item->>'id' and s.original=item->'document'
  ) sample
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object('id', id, 'createdAt', created_at, 'number', generation)
      order by generation desc), '[]'::jsonb) items
    from (select id, created_at, generation from private.pageforge_releases where site_id = site.id order by generation desc limit 20) recent
  ) history
  where site.id = target_site and site.owner_id = auth.uid() and site.archived_at is null
$$;

create or replace function private.pageforge_publish(target_site uuid, owner uuid, next_epoch integer, review jsonb) returns uuid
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

  if exists (select from private.pageforge_review_pages(target_site) p where p.stale) then
    raise exception 'Source page changed' using errcode='40001';
  end if;
  insert into private.pageforge_release_pages(release_id,page_id,path,content)
  select release,p.id,case when p.id=home then '' else p.slug end,p.content
  from private.pageforge_review_pages(target_site) p;

  if exists (select from private.pageforge_release_pages p
    cross join lateral jsonb_path_query(p.content,'$.**.pageId') ref
    where p.release_id=release and not exists(select from private.pageforge_release_pages dest
      where dest.release_id=release and dest.page_id::text=ref#>>'{}')) then
    raise exception 'Unavailable page link' using errcode='22023';
  end if;
  -- Filtering a disabled group can orphan a visible action in the same section.
  if exists (select from private.pageforge_release_pages p
    cross join lateral jsonb_array_elements(p.content->'sections') section
    cross join lateral jsonb_path_query(section,'$.**.nodeId') target
    where p.release_id=release and not exists (
      with recursive nodes(node) as (
        select value from jsonb_array_elements(section#>'{document,content}')
        union all
        select child.value from nodes
        cross join lateral jsonb_array_elements(nodes.node->'children') child
      )
      select from nodes where node->'id'=target
    )) then
    raise exception 'Unavailable section link' using errcode='22023';
  end if;
  insert into private.pageforge_release_assets(release_id,asset_id)
  select distinct release,used.asset_id from private.pageforge_release_pages p
  cross join lateral private.pageforge_section_asset_ids(p.content) used(asset_id)
  where p.release_id=release;

  insert into private.pageforge_path_claims(site_id, path, page_id)
  select target_site, path, page_id from private.pageforge_release_pages
  where release_id = release and path <> '' on conflict (site_id, path) do nothing;
  return release;
end;
$$;

create or replace function public.pageforge_read_release(target_handle text, target_path text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('settings', release.settings, 'path', route.path, 'id', page.page_id,
    'handle', site.handle, 'locale', route.locale, 'alternates', routes.alternates,
    'content', page.content, 'assets', (select coalesce(jsonb_agg(a.asset_id),'[]'::jsonb)
      from private.pageforge_release_assets a where a.release_id=release.id), 'routes', routes.items, 'collections', collections.items)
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
