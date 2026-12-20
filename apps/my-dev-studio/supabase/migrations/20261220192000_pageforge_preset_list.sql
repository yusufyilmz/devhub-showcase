-- Type metadata belongs to the site, separate from the template record ID and
-- the freshly allocated content IDs in each use of the template. Old templates
-- remain untyped. A copied document pins the key/version and never reads a live
-- definition during rendering.
alter table private.pageforge_builder_records
  add column definition_id uuid unique,
  add column source_page_id uuid,
  add column archived_at timestamptz,
  add constraint pageforge_definition_kind check (
    (definition_id is null or (kind in ('page-template','section-template') and definition_id <> record_id))
    and (source_page_id is null or kind = 'page-template')
    and (archived_at is null or kind in ('page-template','section-template','group-template'))
  );

create unique index pageforge_definition_name on private.pageforge_builder_records (
  site_id, lower(btrim(regexp_replace(document->>'name','[[:space:]]+',' ','g')))
) where definition_id is not null and archived_at is null;

-- The original low-level writer must not resurrect an archived template.
create function private.pageforge_check_template_archive()
returns trigger language plpgsql set search_path = '' as $$
begin
  if old.archived_at is not null then
    raise exception 'Template archived' using errcode='40001';
  end if;
  return new;
end $$;
revoke all on function private.pageforge_check_template_archive() from public,anon,authenticated;
create trigger pageforge_template_archive before update on private.pageforge_builder_records
  for each row when (old.archived_at is not null)
  execute function private.pageforge_check_template_archive();

-- A null payload archives a template. Writes and archives share the same owner
-- lock and revision counter. Names remain available for reuse after archive.
create function public.pageforge_manage_definition(target_site uuid,target_page uuid,target_id uuid,
  record_kind text,expected_revision integer,payload jsonb)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  result integer;
begin
  perform 1 from public.sites where id=target_site and owner_id=actor and archived_at is null for update;
  if not found or not exists(select from public.site_pages where id=target_page and site_id=target_site
      and owner_id=actor and archived_at is null)
    then raise exception 'Site or page unavailable' using errcode='P0002'; end if;
  if record_kind is null or record_kind not in ('page-template','section-template','group-template')
    or expected_revision is null or expected_revision < 0 or target_id is null
    then raise exception 'Invalid template' using errcode='22023'; end if;
  if payload is null or payload = 'null'::jsonb then
    update private.pageforge_builder_records set archived_at=now(),updated_at=now(),revision=revision+1
      where site_id=target_site and owner_id=actor and record_id=target_id and kind=record_kind
        and revision=expected_revision and archived_at is null returning revision into result;
    if not found then raise exception 'Template changed' using errcode='40001'; end if;
    return result;
  end if;
  if record_kind='group-template' or payload->>'kind' is distinct from record_kind
    or btrim(regexp_replace(payload->>'name','[[:space:]]+',' ','g'))=''
    then raise exception 'Invalid definition' using errcode='22023'; end if;
  -- The existing writer validates the envelope, one/two-slot rows, registered
  -- block types and owner-scoped references under the same transaction.
  result := public.pageforge_save_builder_record(target_site,target_id,expected_revision,null,payload);
  update private.pageforge_builder_records
    set definition_id=coalesce(definition_id,gen_random_uuid()),
        source_page_id=case when record_kind='page-template' then target_page end
    where site_id=target_site and owner_id=actor and record_id=target_id and kind=record_kind;
  return result;
end $$;
revoke all on function public.pageforge_manage_definition(uuid,uuid,uuid,text,integer,jsonb) from public,anon,authenticated;
grant execute on function public.pageforge_manage_definition(uuid,uuid,uuid,text,integer,jsonb) to authenticated;

-- Fetch the selected draft through the owner-filtered builder reader on demand.
create function public.pageforge_list_presets(target_site uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
    'id',r.record_id,'kind',r.kind,'name',r.document->>'name','revision',r.revision,
    'definitionId',r.definition_id,'sourcePageId',r.source_page_id
  )) order by r.updated_at desc,r.record_id),'[]'::jsonb)
  from private.pageforge_builder_records r
  join public.sites s on s.id=r.site_id and s.owner_id=r.owner_id and s.archived_at is null
  where r.site_id=target_site and r.owner_id=auth.uid() and r.archived_at is null
    and r.kind in ('section-template','group-template','page-template')
$$;
revoke all on function public.pageforge_list_presets(uuid) from public,anon,authenticated;
grant execute on function public.pageforge_list_presets(uuid) to authenticated;
