-- Apply the same visibility rules at publication and when reading older snapshots.
-- NULL collections means the internal review pass. Public reads always supply the
-- release's own projected collections for the selected page, including an empty array.
create function private.pageforge_binding_visible(binding jsonb, collections jsonb) returns boolean
language sql immutable set search_path = '' as $$
  select exists (
    select from jsonb_array_elements(collections) c
    cross join lateral jsonb_array_elements(c->'entries') e
    where c->'slug' = binding->'collection' and c->'kind' = binding->'kind'
      and e->'slug' = binding->'entry'
      and binding->>'field' in ('title','summary','body') and e ? (binding->>'field')
  )
$$;

create function private.pageforge_project_nodes(nodes jsonb, collections jsonb, lang text) returns jsonb
language plpgsql immutable set search_path = '' as $$
declare
  node jsonb;
  children jsonb;
  projected jsonb := '[]';
begin
  for node in select value from jsonb_array_elements(nodes) loop
    if node->'enabled' = 'false'::jsonb
      or node->'visibility' @> '{"desktop":false,"tablet":false,"phone":false}' then continue; end if;
    if node->>'kind' = 'group' then
      children := private.pageforge_project_nodes(node->'children', collections, lang);
      if children = '[]'::jsonb then continue; end if;
      node := jsonb_set(node, '{children}', children);
    elsif node->>'kind' in ('card','service') then
      if node#>'{card,showBody}' = 'false'::jsonb then
        node := node - array['body','binding','details','actions','media'] #- '{item,body}' #- '{item,url}';
      end if;
      if node#>'{card,showDescription}' = 'false'::jsonb then
        node := node - 'description' #- '{item,meta}';
      end if;
    end if;
    if collections is not null then
      if node ? 'titleSource' and not private.pageforge_binding_visible(node#>'{titleSource,binding}', collections) then
        node := node - 'titleSource';
      end if;
      if node ? 'binding' and not private.pageforge_binding_visible(node->'binding', collections) then
        node := node - 'binding';
        -- Once the reference is removed there is no signal left for the renderer's empty state.
        if coalesce(node->>'body','') !~ '[^[:space:]]' then
          node := jsonb_set(node, '{body}', to_jsonb(case when split_part(lang,'-',1) = 'tr'
            then 'İçerik kullanılamıyor.' else 'Content unavailable.' end));
        end if;
      end if;
    end if;
    projected := projected || node;
  end loop;
  return projected;
end
$$;

-- Hidden media and destinations must never enter a new release grant or block a review.
create or replace function private.pageforge_visible_nodes(nodes jsonb) returns jsonb
language sql immutable set search_path = '' as $$
  select private.pageforge_project_nodes(nodes, null, null)
$$;

create function private.pageforge_project_content(content jsonb, collections jsonb, lang text) returns jsonb
language sql immutable set search_path = '' as $$
  select jsonb_set(content, '{sections}', coalesce(jsonb_agg(
    case when s#>>'{document,kind}' = 'composition' then
      jsonb_set(s, '{document,content}', private.pageforge_project_nodes(s#>'{document,content}', collections, lang))
    else s end order by position
  ), '[]'::jsonb))
  from jsonb_array_elements(content->'sections') with ordinality t(s,position)
$$;

-- Old image grants are immutable. Intersect them with visible references across
-- the same release, retaining images reused in a visible slot on another page.
create function private.pageforge_shown_assets(target_release uuid) returns table(asset_id uuid)
language sql stable set search_path = '' as $$
  select distinct used.asset_id
  from private.pageforge_release_pages p
  cross join lateral private.pageforge_section_asset_ids(
    case when jsonb_path_exists(p.content, '$.**.card.showBody ? (@ == false)')
      then private.pageforge_project_content(p.content, null, null)
      else p.content end
  ) used(asset_id)
  join private.pageforge_release_assets grant_row
    on grant_row.release_id = p.release_id and grant_row.asset_id = used.asset_id
  where p.release_id = target_release
$$;

revoke all on function private.pageforge_binding_visible(jsonb,jsonb),
  private.pageforge_project_nodes(jsonb,jsonb,text), private.pageforge_visible_nodes(jsonb),
  private.pageforge_project_content(jsonb,jsonb,text), private.pageforge_shown_assets(uuid)
  from public, anon, authenticated;

create or replace function public.pageforge_read_public_asset(target_handle text, target_asset uuid) returns text
language sql stable security definer set search_path = '' as $$
  select encode(asset.rendition, 'base64')
  from public.sites site
  join private.pageforge_releases release on release.id = site.active_release_id
    and release.site_id = site.id and release.owner_id = site.owner_id
  join private.pageforge_assets asset on asset.site_id = site.id and asset.owner_id = site.owner_id
    and asset.id = target_asset and asset.approved_at is not null and asset.revoked_at is null
  where site.handle = target_handle and site.archived_at is null
    and exists (select from private.pageforge_shown_assets(release.id) a where a.asset_id = target_asset)
$$;

create or replace function public.pageforge_read_release(target_handle text, target_path text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('settings', release.settings, 'path', route.path, 'id', page.page_id,
    'handle', site.handle, 'locale', route.locale, 'alternates', routes.alternates,
    'content', private.pageforge_project_content(page.content, collections.items, release.settings->>'language'),
    'assets', (select coalesce(jsonb_agg(a.asset_id),'[]'::jsonb) from private.pageforge_shown_assets(release.id) a),
    'routes', routes.items, 'collections', collections.items)
  from public.sites site
  join private.pageforge_releases release on release.id = site.active_release_id and release.site_id = site.id and release.owner_id = site.owner_id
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
