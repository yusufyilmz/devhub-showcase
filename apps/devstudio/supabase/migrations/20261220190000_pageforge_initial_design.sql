-- Distinct operations fail closed until the database supports grouped creation.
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
    when 'first-page', 'first-design' then
      insert into public.sites(owner_id, settings)
        values (actor, input->'settings') returning id into draft_site;
      allocated := public.manage_site_page(draft_site, 'create', null, input->>'title', input->>'slug');
    when 'titled-page', 'titled-path', 'titled-design' then
      draft_site := (input->>'site')::uuid;
      perform private.lock_pageforge_site(draft_site);
      draft_slug := input->>'slug';
      if exists (select 1 from public.site_pages where site_id = draft_site and slug = draft_slug)
        or exists (select 1 from private.pageforge_collections where site_id = draft_site and slug = draft_slug)
        or exists (select 1 from private.pageforge_path_claims where site_id = draft_site and path = draft_slug)
      then
        if operation = 'titled-path' or input->'exactSlug' = 'true'::jsonb then
          raise exception 'Page path in use' using errcode = 'PFG03';
        end if;
        draft_slug := left(draft_slug, 52) || '-' || left(request_id::text, 8);
      end if;
      allocated := public.manage_site_page(draft_site, 'create', null, input->>'title', draft_slug);
    when 'duplicate-page', 'duplicate' then
      draft_site := (input->>'site')::uuid;
      allocated := public.manage_site_page(draft_site, 'duplicate', (input->>'page')::uuid, input->>'title', input->>'slug');
      perform private.pageforge_copy_design(draft_site,(input->>'page')::uuid,allocated);
    when 'create' then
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
  -- Keep allocation, first homepage and the reviewed design in the same transaction.
  -- The retry signature uses the stable selection in input, not regenerated layout IDs.
  if operation in ('first-design', 'titled-design') then
    if template_draft #>> '{document,title}' is distinct from input->>'title'
       or coalesce(input #>> '{selection,layout}', '') not in ('single','split','cover') then
      raise exception 'Invalid starting design' using errcode = '22023';
    end if;
    select revision into strict base_revision from public.site_pages
      where site_id=draft_site and owner_id=actor and id=allocated and archived_at is null;
    perform public.pageforge_save_builder_record(draft_site,allocated,0,base_revision,
      jsonb_build_object('kind','page','schemaVersion',1,'page',template_draft));
  end if;
  insert into private.pageforge_allocations values (actor, request_id, signature, allocated);
  return allocated;
end;
$$;
