-- Links in a saved design can target an original page. Guard the common
-- archive write while the site is locked, including direct Site Builder calls.
create function private.pageforge_check_design_links() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if exists (
    select from private.pageforge_builder_records r
    join public.site_pages p on p.id=r.page_id and p.site_id=r.site_id and p.owner_id=r.owner_id
    where r.site_id=old.site_id and r.owner_id=old.owner_id and r.kind='page'
      and p.id<>old.id and p.archived_at is null
      and jsonb_path_exists(r.document,'$.**.pageId ? (@ == $id)',jsonb_build_object('id',old.id))
  ) then raise exception 'Remove page links before archiving' using errcode='22023'; end if;
  return new;
end;
$$;
revoke all on function private.pageforge_check_design_links() from public, anon, authenticated;
create trigger pageforge_check_design_links before update of archived_at on public.site_pages
  for each row when (old.archived_at is null and new.archived_at is not null)
  execute function private.pageforge_check_design_links();

-- The legacy reviewed RPC continues to guard pages without a saved design.
create function public.reviewed_builder_page_change(
  target_site uuid, target_page uuid, operation text, expected_revision integer,
  expected_builder_revision integer, page_title text default null, page_slug text default null
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  saved jsonb;
  next_base integer;
begin
  if operation is null or operation not in ('rename','archive') then
    raise exception 'Invalid operation' using errcode='22023';
  end if;
  perform 1 from public.sites where id=target_site and owner_id=actor and archived_at is null for update;
  if not found then raise exception 'Site not found' using errcode='P0002'; end if;
  perform 1 from public.site_pages where id=target_page and site_id=target_site and owner_id=actor
    and slug=page_slug and archived_at is null and revision=expected_revision for update;
  if not found then raise exception 'Page changed' using errcode='40001'; end if;
  select document into saved from private.pageforge_builder_records
    where site_id=target_site and record_id=target_page and owner_id=actor and kind='page'
      and base_revision=expected_revision and revision=expected_builder_revision for update;
  if not found then raise exception 'Design changed' using errcode='40001'; end if;
  perform public.manage_site_page(target_site,operation,target_page,page_title,page_slug);
  if operation='rename' then
    select revision into strict next_base from public.site_pages
      where id=target_page and site_id=target_site and owner_id=actor;
    perform public.pageforge_save_builder_record(target_site,target_page,expected_builder_revision,next_base,
      jsonb_set(saved,'{page,document,title}',to_jsonb(page_title)));
  end if;
  return target_page;
end;
$$;
revoke all on function public.reviewed_builder_page_change(uuid,uuid,text,integer,integer,text,text) from public,anon,authenticated;
grant execute on function public.reviewed_builder_page_change(uuid,uuid,text,integer,integer,text,text) to authenticated;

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
    when 'image' then
      allocated := public.pageforge_upload_asset((input->>'site')::uuid, input->>'label', input->>'png');
    else raise exception 'Unknown allocation operation' using errcode = '22023';
  end case;
  insert into private.pageforge_allocations values (actor, request_id, signature, allocated);
  return allocated;
end;
$$;
