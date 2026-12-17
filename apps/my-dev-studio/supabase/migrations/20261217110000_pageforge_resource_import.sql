-- Only rewrite typed image references, never prose that happens to contain a UUID.
create function private.pageforge_restore_images(node jsonb, images jsonb)
returns jsonb language plpgsql strict set search_path = '' as $$
declare
  result jsonb;
  pair record;
begin
  case jsonb_typeof(node)
    when 'array' then
      select coalesce(jsonb_agg(private.pageforge_restore_images(item, images) order by position), '[]'::jsonb)
        into result from jsonb_array_elements(node) with ordinality as items(item, position);
    when 'object' then
      result := '{}'::jsonb;
      for pair in select * from jsonb_each(node) loop
        if pair.key in ('assetId','backgroundAssetId') then
          if images -> (pair.value #>> '{}') is null then
            raise exception 'Missing bundled image' using errcode = '22023';
          end if;
          result := result || jsonb_build_object(pair.key, images -> (pair.value #>> '{}'));
        else
          result := result || jsonb_build_object(pair.key, private.pageforge_restore_images(pair.value, images));
        end if;
      end loop;
    else result := node;
  end case;
  return result;
end;
$$;
revoke all on function private.pageforge_restore_images(jsonb,jsonb) from public, anon, authenticated;

-- Called only from the authenticated, replay-protected allocation below. Always
-- start with a new private site. All resource writes enforce the usual quotas.
create function private.pageforge_restore_bundle(target_handle text, bundle jsonb)
returns uuid language plpgsql set search_path = '' as $$
declare
  target uuid;
  shells jsonb;
  images jsonb := '{}'::jsonb;
  resource jsonb;
  entry jsonb;
  imported jsonb;
  page_id uuid;
  base_revision integer;
begin
  if jsonb_typeof(bundle#>'{resources,assets}') is distinct from 'array'
    or jsonb_typeof(bundle#>'{resources,collections}') is distinct from 'array'
    or jsonb_typeof(bundle->'pages') is distinct from 'array'
    or octet_length(bundle::text) > 5000000 then
    raise exception 'Invalid resource bundle' using errcode = '22023';
  end if;
  select jsonb_agg(jsonb_build_object('id',p->'id','slug',p->'slug','sections','[]'::jsonb,
    'document',jsonb_build_object('layout','flow','placements','[]'::jsonb,
      'schemaVersion',1,'title',p#>'{document,title}')) order by ord)
    into shells from jsonb_array_elements(bundle->'pages') with ordinality as pages(p,ord);
  target := public.pageforge_apply_template('site-import@3',target_handle,bundle->'settings',shells,null);

  for resource in select value from jsonb_array_elements(bundle#>'{resources,assets}') loop
    if images ? (resource->>'id') then
      raise exception 'Duplicate image' using errcode = '22023';
    end if;
    images := images || jsonb_build_object((resource->>'id')::uuid,
      public.pageforge_upload_asset(target,resource->>'label',resource->>'png'));
  end loop;
  for resource in select value from jsonb_array_elements(bundle#>'{resources,collections}') loop
    perform public.pageforge_write_collection(target,resource->>'slug','',0,resource - 'slug' - 'entries');
    for entry in select value from jsonb_array_elements(resource->'entries') loop
      perform public.pageforge_write_collection(target,resource->>'slug',entry->>'slug',0,entry - 'slug');
    end loop;
  end loop;
  if bundle ? 'builderTheme' then
    perform public.pageforge_save_builder_record(target,target,0,null,
      jsonb_build_object('kind','site','schemaVersion',1,'theme',bundle->'builderTheme'));
  end if;

  for imported in select private.pageforge_restore_images(value,images) from jsonb_array_elements(bundle->'pages') loop
    page_id := (imported->>'id')::uuid;
    select revision into strict base_revision from public.site_pages
      where site_id=target and owner_id=auth.uid() and id=page_id and archived_at is null;
    if imported ? 'design' then
      perform public.pageforge_save_builder_record(target,page_id,0,base_revision,
        jsonb_build_object('kind','page','schemaVersion',1,'page',imported->'design'));
    else
      perform public.save_site_page(target,page_id,base_revision,gen_random_uuid(),
        jsonb_build_object('template','site-import@3'),imported->'document',imported->'sections');
    end if;
  end loop;
  return target;
end;
$$;
revoke all on function private.pageforge_restore_bundle(text,jsonb) from public, anon, authenticated;

create or replace function public.pageforge_allocate(request_id uuid, operation text, input jsonb, template_draft jsonb default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  signature text := md5(jsonb_build_array(operation, input)::text);
  prior private.pageforge_allocations%rowtype;
  allocated uuid;
  draft_site uuid;
  draft_slug text;
  imported jsonb;
  base_revision integer;
begin
  if actor is null then raise exception 'Sign in before allocating a resource' using errcode = '42501'; end if;
  if request_id is null then raise exception 'Missing request ID' using errcode = '22023'; end if;
  perform pg_advisory_xact_lock(hashtextextended(actor::text || ':' || request_id::text, 916));
  select * into prior from private.pageforge_allocations entry
    where entry.owner_id = actor and entry.request_id = pageforge_allocate.request_id;
  if found then
    if prior.signature <> signature then
      raise exception 'Request ID already used for another allocation' using errcode = '23505';
    end if;
    return prior.result;
  end if;

  case operation
    when 'site' then
      insert into public.sites(owner_id, handle, settings) values (actor, input->>'handle', input->'settings') returning id into allocated;
    when 'first-page' then
      insert into public.sites(owner_id, settings)
        values (actor, input->'settings') returning id into draft_site;
      allocated := public.manage_site_page(draft_site, 'create', null, input->>'title', input->>'slug');
    when 'titled-page' then
      draft_site := (input->>'site')::uuid;
      perform private.lock_pageforge_site(draft_site);
      draft_slug := input->>'slug';
      if exists (select 1 from public.site_pages where site_id = draft_site and slug = draft_slug)
        or exists (select 1 from private.pageforge_collections where site_id = draft_site and slug = draft_slug)
        or exists (select 1 from private.pageforge_path_claims where site_id = draft_site and path = draft_slug)
      then draft_slug := left(draft_slug, 52) || '-' || left(request_id::text, 8); end if;
      allocated := public.manage_site_page(draft_site, 'create', null, input->>'title', draft_slug);
    when 'create', 'duplicate' then
      allocated := public.manage_site_page((input->>'site')::uuid, operation, (input->>'page')::uuid, input->>'title', input->>'slug');
    when 'template' then
      allocated := public.pageforge_apply_template(input->>'key', input->>'handle',
        template_draft->'settings', template_draft->'pages', (input->>'site')::uuid);
    -- A distinct operation fails closed on servers that only understand v1 templates.
    when 'import-design' then
      allocated := public.pageforge_apply_template('site-import@2',input->>'handle',
        template_draft->'settings',template_draft->'pages',null);
      if template_draft ? 'builderTheme' then
        perform public.pageforge_save_builder_record(allocated,allocated,0,null,
          jsonb_build_object('kind','site','schemaVersion',1,'theme',template_draft->'builderTheme'));
      end if;
      -- Create every page before resolving cross-page links. A failed record
      -- rolls back the template, handle claim and allocation receipt together.
      for imported in select value from jsonb_array_elements(template_draft->'pages') where value ? 'design'
      loop
        select revision into strict base_revision from public.site_pages
          where site_id=allocated and owner_id=actor and id=(imported->>'id')::uuid and archived_at is null;
        perform public.pageforge_save_builder_record(allocated,(imported->>'id')::uuid,0,base_revision,
          jsonb_build_object('kind','page','schemaVersion',1,'page',imported->'design'));
      end loop;
    when 'import-bundle' then
      allocated := private.pageforge_restore_bundle(input->>'handle', template_draft);
    when 'image' then
      allocated := public.pageforge_upload_asset((input->>'site')::uuid, input->>'label', input->>'png');
    else raise exception 'Unknown allocation operation' using errcode = '22023';
  end case;
  insert into private.pageforge_allocations values (actor, request_id, signature, allocated);
  return allocated;
end;
$$;
