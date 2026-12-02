create function public.manage_site_page(
  target_site uuid,
  operation text,
  target_page uuid default null,
  page_title text default null,
  page_slug text default null,
  replacement_home uuid default null
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  owner uuid := auth.uid();
  current_site public.sites%rowtype;
  source public.site_pages%rowtype;
  created uuid;
  next_document jsonb;
  next_snapshot jsonb;
  next_navigation jsonb;
  current_home uuid;
begin
  select * into current_site from public.sites
  where id = target_site and owner_id = owner and archived_at is null for update;
  if not found then raise exception 'Site not found' using errcode = 'P0002'; end if;

  if operation <> 'create' then
    select * into source from public.site_pages
    where id = target_page and site_id = target_site and owner_id = owner and archived_at is null for update;
    if not found then raise exception 'Page not found' using errcode = 'P0002'; end if;
  end if;
  current_home := (current_site.settings->>'homePageId')::uuid;

  if operation in ('create', 'duplicate') then
    if (select count(*) from public.site_pages where site_id = target_site and archived_at is null) >= 50 then
      raise exception 'Site page limit reached' using errcode = '22023';
    end if;
    next_document := jsonb_build_object('schemaVersion', 1, 'title', page_title, 'layout', 'flow', 'placements', '[]'::jsonb);
    insert into public.site_pages(site_id, owner_id, slug, document)
      values (target_site, owner, page_slug, next_document) returning id into created;

    if operation = 'duplicate' then
      with copies as materialized (
        select gen_random_uuid() as id, placement.value, placement.position
        from jsonb_array_elements(source.document->'placements') with ordinality placement(value, position)
      ), inserted as (
        insert into public.site_sections(id, site_id, page_id, owner_id, document)
        select copies.id, target_site, created, owner, section.document
        from copies join public.site_sections section on section.id = (copies.value->>'sectionId')::uuid
          and section.page_id = source.id and section.site_id = target_site and section.owner_id = owner
        returning id
      )
      select source.document || jsonb_build_object('title', page_title, 'placements', coalesce(
        jsonb_agg(copies.value || jsonb_build_object('id', gen_random_uuid(), 'sectionId', copies.id) order by copies.position),
        '[]'::jsonb
      )) into next_document from copies join inserted using (id);
      if jsonb_array_length(source.document->'placements') <> jsonb_array_length(next_document->'placements') then
        raise exception 'Source page sections are incomplete' using errcode = '22023';
      end if;
      update public.site_pages set document = next_document where id = created;
    end if;

    if current_home is null then
      update public.sites set settings = current_site.settings || jsonb_build_object(
        'homePageId', created, 'navigation', jsonb_build_array(created)
      ) where id = target_site;
    end if;
    return created;
  end if;

  if operation = 'rename' then
    next_document := source.document || jsonb_build_object('title', page_title);
    if source.slug = page_slug and source.document = next_document then return source.id; end if;
    update public.site_pages set slug = page_slug, document = next_document, revision = source.revision + 1
      where id = source.id;
    select coalesce(jsonb_agg(jsonb_build_object('id', id, 'document', document) order by id), '[]'::jsonb)
      into next_snapshot from public.site_sections where page_id = source.id and site_id = target_site and owner_id = owner;
    insert into public.site_page_revisions(page_id, site_id, owner_id, revision, request_id, request, document, sections)
      values (source.id, target_site, owner, source.revision + 1, gen_random_uuid(), '{"operation":"rename"}', next_document, next_snapshot);
    return source.id;
  end if;

  if operation = 'archive' then
    if current_home = source.id and (replacement_home is null or replacement_home = source.id or not exists (
      select 1 from public.site_pages where id = replacement_home and site_id = target_site and owner_id = owner and archived_at is null
    )) then raise exception 'Choose a replacement homepage' using errcode = '22023'; end if;

    if exists (
      select 1 from public.site_sections section join public.site_pages page on page.id = section.page_id
      where section.site_id = target_site and section.owner_id = owner and section.page_id <> source.id and page.archived_at is null
        and section.document#>>'{destination,type}' = 'page'
        and section.document#>>'{destination,pageId}' = source.id::text
    ) then raise exception 'Remove page links before archiving their destination' using errcode = '22023'; end if;

    select coalesce(jsonb_agg(value order by position), '[]'::jsonb) into next_navigation
      from jsonb_array_elements(current_site.settings->'navigation') with ordinality nav(value, position)
      where value <> to_jsonb(source.id);
    update public.sites set settings = current_site.settings || jsonb_build_object(
      'navigation', next_navigation, 'homePageId', case when current_home = source.id then replacement_home else current_home end
    ) where id = target_site;
    update public.site_pages set archived_at = now() where id = source.id;
    return source.id;
  end if;

  raise exception 'Invalid page management operation' using errcode = '22023';
end;
$$;

-- Page creation, renaming and archiving share the same lock and update site settings atomically.
revoke insert, update on public.site_pages from authenticated;
revoke insert (id, site_id, owner_id, slug, document), update (slug) on public.site_pages from authenticated;
revoke all on function public.manage_site_page(uuid, text, uuid, text, text, uuid) from public, anon, authenticated;
grant execute on function public.manage_site_page(uuid, text, uuid, text, text, uuid) to authenticated;
