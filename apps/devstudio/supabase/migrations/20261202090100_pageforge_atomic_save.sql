create table public.site_page_revisions (
  page_id uuid not null,
  site_id uuid not null,
  owner_id uuid not null,
  revision integer not null,
  request_id uuid not null,
  request jsonb not null,
  document jsonb not null,
  sections jsonb not null,
  created_at timestamptz not null default now(),
  primary key (page_id, revision),
  unique (page_id, request_id),
  foreign key (page_id, site_id, owner_id) references public.site_pages(id, site_id, owner_id) on delete cascade
);

alter table public.site_page_revisions enable row level security;
create policy site_page_revisions_owner on public.site_page_revisions for select to authenticated
  using (owner_id = (select auth.uid()));
revoke all on public.site_page_revisions from public, anon, authenticated;
grant select on public.site_page_revisions to authenticated;

create function public.save_site_page(
  target_site uuid,
  target_page uuid,
  expected_revision integer,
  edit_request_id uuid,
  edit_request jsonb,
  next_document jsonb,
  next_sections jsonb
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  owner uuid := auth.uid();
  current_revision integer;
  previous public.site_page_revisions%rowtype;
begin
  if owner is null then
    raise exception 'Sign in to edit this page' using errcode = '42501';
  end if;

  perform 1 from public.sites where id = target_site and owner_id = owner and archived_at is null for share;
  if not found then
    raise exception 'Page not found' using errcode = 'P0002';
  end if;

  -- The page lock serializes writers and makes the replay check race-free.
  select page.revision into current_revision
  from public.site_pages page
  where page.id = target_page and page.site_id = target_site and page.owner_id = owner
    and page.archived_at is null
  for update of page;
  if not found then
    raise exception 'Page not found' using errcode = 'P0002';
  end if;

  select * into previous from public.site_page_revisions
  where page_id = target_page and request_id = edit_request_id;
  if found then
    if previous.request is distinct from edit_request or previous.revision - 1 is distinct from expected_revision then
      raise exception 'Request ID already used for a different edit' using errcode = '23505';
    end if;
    return jsonb_build_object('revision', previous.revision);
  end if;
  if current_revision is distinct from expected_revision then
    raise exception 'Page revision has changed' using errcode = '40001';
  end if;

  if (edit_request_id is not null
    and jsonb_typeof(edit_request) = 'object'
    and octet_length(edit_request::text) <= 300000
    and jsonb_typeof(next_document) = 'object'
    and next_document->'schemaVersion' = '1'::jsonb
    and next_document->>'layout' in ('flow', 'split-scroll')
    and jsonb_typeof(next_document->'placements') = 'array'
    and jsonb_typeof(next_sections) = 'array'
    and octet_length(next_document::text) + octet_length(next_sections::text) <= 260000) is not true then
    raise exception 'Invalid page snapshot' using errcode = '22023';
  end if;

  if jsonb_array_length(next_sections) > 80
    or jsonb_array_length(next_document->'placements') <> jsonb_array_length(next_sections)
    or (select count(distinct value->>'id') from jsonb_array_elements(next_document->'placements'))
      <> jsonb_array_length(next_sections)
    or (select count(distinct value->>'sectionId') from jsonb_array_elements(next_document->'placements'))
      <> jsonb_array_length(next_sections)
    or (select count(distinct value->>'id') from jsonb_array_elements(next_sections))
      <> jsonb_array_length(next_sections)
    or exists (
      select 1 from jsonb_array_elements(next_document->'placements') placement
      left join jsonb_array_elements(next_sections) section on section->>'id' = placement->>'sectionId'
      where (section is not null
        and section - array['id','document'] = '{}'::jsonb
        and placement - array['id','sectionId','region','visible','presentation'] = '{}'::jsonb
        and (placement->'presentation') - array['variant','surface','width'] = '{}'::jsonb
        and jsonb_typeof(placement->'visible') = 'boolean'
        and (placement->>'id')::uuid::text = placement->>'id'
        and (placement->>'sectionId')::uuid::text = placement->>'sectionId'
        and placement#>>'{presentation,surface}' in ('plain','muted','card')
        and placement#>>'{presentation,width}' in ('contained','reading','bleed')
        and placement->>'region' in ('header', 'hero', 'main', 'aside', 'footer')
        and (placement->>'region' <> 'aside' or next_document->>'layout' = 'split-scroll')
        and case section#>>'{document,kind}'
          when 'text' then placement#>>'{presentation,variant}' = 'prose'
          when 'hero' then placement#>>'{presentation,variant}' in ('stacked','centered')
          when 'cta' then placement#>>'{presentation,variant}' in ('button','link')
          else false end) is not true
    )
    or exists (
      select 1 from jsonb_array_elements(next_sections) section
      where section#>>'{document,destination,type}' = 'page' and not exists (
        select 1 from public.site_pages target
        where target.id = (section#>>'{document,destination,pageId}')::uuid
          and target.site_id = target_site and target.owner_id = owner and target.archived_at is null
      )
    ) then
    raise exception 'Invalid page placements or section references' using errcode = '22023';
  end if;

  delete from public.site_sections existing
  where existing.page_id = target_page and existing.site_id = target_site and existing.owner_id = owner
    and not exists (select 1 from jsonb_array_elements(next_sections) item where (item->>'id')::uuid = existing.id);

  insert into public.site_sections (id, site_id, page_id, owner_id, document)
  select (item->>'id')::uuid, target_site, target_page, owner, item->'document'
  from jsonb_array_elements(next_sections) item
  on conflict (id) do update set document = excluded.document
    where site_sections.page_id = target_page and site_sections.site_id = target_site
      and site_sections.owner_id = owner and site_sections.document is distinct from excluded.document;

  -- ON CONFLICT never moves someone else's section to this page.
  if (select count(*) from public.site_sections where page_id = target_page and site_id = target_site and owner_id = owner)
    <> jsonb_array_length(next_sections) then
    raise exception 'Section ID belongs to a different page' using errcode = '23505';
  end if;

  update public.site_pages set document = next_document, revision = current_revision + 1
  where id = target_page and site_id = target_site and owner_id = owner;
  insert into public.site_page_revisions (page_id, site_id, owner_id, revision, request_id, request, document, sections)
    values (target_page, target_site, owner, current_revision + 1, edit_request_id, edit_request, next_document, next_sections);

  return jsonb_build_object('revision', current_revision + 1);
end;
$$;

revoke all on function public.save_site_page(uuid, uuid, integer, uuid, jsonb, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.save_site_page(uuid, uuid, integer, uuid, jsonb, jsonb, jsonb) to authenticated;
