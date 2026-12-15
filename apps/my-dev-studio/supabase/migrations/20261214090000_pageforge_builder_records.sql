-- Private workspace records. Nothing here changes the public release or the v1 editor.
-- Validate the envelope and relational boundaries in Postgres. The shared document
-- schemas also validate each component's fields before save and again on read.
create function private.pageforge_builder_shape(payload jsonb)
returns boolean language plpgsql immutable set search_path = '' as $$
declare
  kind text := payload->>'kind';
  page jsonb := payload->'page';
  doc jsonb := page->'document';
  sections jsonb;
  section jsonb;
  block record;
  node_count int;
  ids text[];
  placed text[];
begin
  if jsonb_typeof(payload) is distinct from 'object'
    or payload->'schemaVersion' is distinct from '1'::jsonb
    or octet_length(payload::text) > 250000 then return false; end if;
  if kind = 'site' then
    return (jsonb_typeof(payload->'theme') = 'object'
      and payload - array['kind','schemaVersion','theme'] = '{}'::jsonb) is true;
  end if;
  if kind in ('page-template','section-template','group-template') then
    if jsonb_typeof(payload->'name') is distinct from 'string'
      or length(btrim(payload->>'name')) not between 1 and 120 then return false; end if;
  elsif kind is distinct from 'page' or payload ? 'name' then return false; end if;
  if kind in ('page','page-template') then
    if (payload - array['kind','name','schemaVersion','page'] = '{}'::jsonb
      and jsonb_typeof(page) = 'object' and page - array['document','sections'] = '{}'::jsonb
      and doc->'schemaVersion' = '2'::jsonb and jsonb_typeof(doc->'title') = 'string'
      and length(btrim(doc->>'title')) between 1 and 120
      and jsonb_typeof(doc->'groups') = 'array' and jsonb_typeof(page->'sections') = 'array') is not true
    then return false; end if;
    sections := page->'sections';
    if jsonb_array_length(doc->'groups') > 80 or jsonb_array_length(sections) > 80 then return false; end if;
    if exists (select from jsonb_array_elements(doc->'groups') g
      where jsonb_typeof(g->'id') is distinct from 'string' or jsonb_typeof(g->'slots') is distinct from 'array'
        or jsonb_array_length(g->'slots') not between 1 and 2
        or (g ? 'leftPercent' and (jsonb_array_length(g->'slots') <> 2
          or jsonb_typeof(g->'leftPercent') <> 'number' or (g->>'leftPercent')::numeric not between 1 and 99))
        or (g ? 'pinSlotId' and (jsonb_array_length(g->'slots') <> 2
          or not exists (select from jsonb_array_elements(g->'slots') col where col->'id'=g->'pinSlotId'))))
      or exists (select from jsonb_path_query(doc,'$.groups[*].slots[*]') s
        where jsonb_typeof(s->'id') is distinct from 'string' or jsonb_typeof(s->'placements') is distinct from 'array')
      or exists (select from jsonb_path_query(doc,'$.groups[*].slots[*].placements[*]') p
        left join jsonb_array_elements(sections) s on s->'id'=p->'sectionId'
        where jsonb_typeof(p->'id') is distinct from 'string' or jsonb_typeof(p->'sectionId') is distinct from 'string'
          or jsonb_typeof(p->'visible') is distinct from 'boolean'
          or (p#>>'{presentation,surface}' in ('plain','muted','card')
            and p#>>'{presentation,width}' in ('contained','reading','bleed')
            and case s#>>'{document,kind}'
              when 'composition' then p#>>'{presentation,variant}' = 'composition'
              when 'text' then p#>>'{presentation,variant}' = 'prose'
              when 'hero' then p#>>'{presentation,variant}' in ('stacked','centered')
              when 'cta' then p#>>'{presentation,variant}' in ('button','link')
              when 'list' then p#>>'{presentation,variant}' in ('features','pricing','testimonials','stats','faq','links','logos','steps')
              when 'gallery' then p#>>'{presentation,variant}' in ('grid','masonry','featured')
              else false end) is not true) then return false; end if;
    if exists (
      select from (
        select jsonb_path_query(doc,'$.groups[*].id') as key
        union all select jsonb_path_query(doc,'$.groups[*].slots[*].id')
        union all select jsonb_path_query(doc,'$.groups[*].slots[*].placements[*].id')
      ) layout_ids group by key having count(*) > 1
    ) then return false; end if;
    select coalesce(array_agg(s->>'id' order by s->>'id'),'{}') into ids from jsonb_array_elements(sections) s;
    select coalesce(array_agg(p->>'sectionId' order by p->>'sectionId'),'{}') into placed
      from jsonb_path_query(doc,'$.groups[*].slots[*].placements[*]') p;
    if ids <> placed or cardinality(ids) <> (select count(distinct value) from unnest(ids) value)
      then return false; end if;
  else
    if payload - array['kind','name','schemaVersion','section'] <> '{}'::jsonb then return false; end if;
    sections := jsonb_build_array(payload->'section');
  end if;
  for section in select value from jsonb_array_elements(sections) loop
    if jsonb_typeof(section->'id') is distinct from 'string' then return false; end if;
    doc := section->'document';
    if doc->'schemaVersion' = '1'::jsonb and kind in ('page','page-template')
      and doc->>'kind' in ('text','hero','cta','list','gallery') then continue; end if;
    if doc->'schemaVersion' is distinct from '2'::jsonb or doc->>'kind' is distinct from 'composition'
      or jsonb_typeof(doc->'content') is distinct from 'array' then return false; end if;
    if kind = 'group-template' and (jsonb_array_length(doc->'content') <> 1
      or doc#>>'{content,0,kind}' is distinct from 'group') then return false; end if;
    if jsonb_array_length(doc->'content') > 24 then return false; end if;
    node_count := 0;
    -- Walk only content nodes. Button actions and binding kinds are not blocks.
    for block in
      with recursive tree(node,depth) as (
        select value,0 from jsonb_array_elements(doc->'content')
        union all
        select child.value,depth+1 from tree cross join lateral
          jsonb_array_elements(node->'children') child where depth < 2 and node->>'kind'='group'
      ) select * from tree
    loop
      node_count := node_count + 1;
      if node_count > 48 or jsonb_typeof(block.node->'id') is distinct from 'string' then return false; end if;
      if block.node->>'kind' = 'group' then
        if block.depth >= 2 or jsonb_typeof(block.node->'children') is distinct from 'array'
          or jsonb_array_length(block.node->'children') > 24 then return false; end if;
      elsif block.node ? 'children' or coalesce(block.node->>'kind','') not in
        ('service','card','gallery','media','text','faq','links','video','widget') then return false;
      end if;
    end loop;
  end loop;
  return true;
exception when data_exception then return false;
end $$;
revoke all on function private.pageforge_builder_shape(jsonb) from public, anon, authenticated;

create table private.pageforge_builder_records (
  site_id uuid not null,
  owner_id uuid not null,
  kind text not null check (kind in ('site','page','page-template','section-template','group-template')),
  record_id uuid not null,
  page_id uuid generated always as (case when kind='page' then record_id end) stored,
  base_revision integer,
  revision integer not null check (revision > 0),
  document jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (site_id,kind,record_id),
  foreign key (site_id,owner_id) references public.sites(id,owner_id) on delete cascade,
  foreign key (page_id,site_id,owner_id) references public.site_pages(id,site_id,owner_id) on delete cascade,
  check (kind <> 'site' or record_id = site_id),
  check ((kind = 'page') = (base_revision is not null) and (base_revision is null or base_revision > 0)),
  check (document->>'kind' = kind and private.pageforge_builder_shape(document))
);
alter table private.pageforge_builder_records enable row level security;
revoke all on private.pageforge_builder_records from public, anon, authenticated;
create trigger pageforge_builder_write_gate before insert or update on private.pageforge_builder_records
  for each row execute function private.pageforge_check_draft_writes();

create function public.pageforge_read_builder_record(target_site uuid,target_id uuid,record_kind text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('record',r.document,'revision',r.revision,'basePageRevision',r.base_revision)
  from private.pageforge_builder_records r
  join public.sites s on s.id=r.site_id and s.owner_id=r.owner_id and s.archived_at is null
  where r.site_id=target_site and r.record_id=target_id and r.kind=record_kind and r.owner_id=auth.uid()
    and (r.page_id is null or exists(select from public.site_pages p where p.id=r.page_id
      and p.site_id=r.site_id and p.owner_id=r.owner_id and p.archived_at is null))
$$;

create function public.pageforge_save_builder_record(target_site uuid,target_id uuid,expected_revision integer,
  base_page_revision integer,payload jsonb)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  record_kind text := payload->>'kind';
  current_revision integer;
  original integer;
begin
  -- Lock in site then page order, including the first write when the record does not exist.
  perform 1 from public.sites where id=target_site and owner_id=actor and archived_at is null for update;
  if not found then raise exception 'Site not found' using errcode='P0002'; end if;
  if target_id is null or private.pageforge_builder_shape(payload) is not true
    or (record_kind='site' and target_id<>target_site)
    or (record_kind='page') is distinct from (base_page_revision is not null)
    then raise exception 'Invalid builder record' using errcode='22023'; end if;
  if record_kind='page' then
    select revision into original from public.site_pages where id=target_id and site_id=target_site
      and owner_id=actor and archived_at is null for share;
    if not found then raise exception 'Page not found' using errcode='P0002'; end if;
    if original is distinct from base_page_revision then
      raise exception 'Source page changed' using errcode='40001'; end if;
  end if;
  select revision into current_revision from private.pageforge_builder_records
    where site_id=target_site and kind=record_kind and record_id=target_id and owner_id=actor;
  if coalesce(current_revision,0) is distinct from expected_revision then
    raise exception 'Builder revision conflict' using errcode='40001'; end if;

  -- Hidden content and disabled covers must satisfy the same site boundary.
  -- Widget UUIDs have no owner resolver yet. Only slug-based field bindings are supported.
  if jsonb_path_exists(payload,'$.**.collectionId')
    or exists (select from jsonb_path_query(payload,'$.**.assetId') ref
      where not exists (select from private.pageforge_assets a where a.id::text=ref#>>'{}'
        and a.owner_id=actor and a.site_id=target_site and a.revoked_at is null))
    or exists (select from jsonb_path_query(payload,'$.**.backgroundAssetId') ref
      where not exists (select from private.pageforge_assets a where a.id::text=ref#>>'{}'
        and a.owner_id=actor and a.site_id=target_site and a.revoked_at is null))
    or exists (select from jsonb_path_query(payload,'$.**.pageId') ref
      where not exists (select from public.site_pages p where p.id::text=ref#>>'{}'
        and p.owner_id=actor and p.site_id=target_site and p.archived_at is null))
    or exists (select from jsonb_path_query(payload,'$.**.binding') b
      where not exists (select from private.pageforge_collections c
        join private.pageforge_entries e on e.site_id=c.site_id and e.collection=c.slug
        where c.site_id=target_site and c.owner_id=actor and c.kind=b->>'kind'
          and (record_kind <> 'page' or target_id=any(c.page_ids))
          and c.slug=b->>'collection' and e.slug=b->>'entry' and b->>'field' in ('title','summary','body')))
    then raise exception 'Invalid builder reference' using errcode='22023'; end if;
  insert into private.pageforge_builder_records(site_id,owner_id,kind,record_id,base_revision,revision,document)
    values(target_site,actor,record_kind,target_id,base_page_revision,expected_revision+1,payload)
    on conflict(site_id,kind,record_id) do update set document=excluded.document,
      base_revision=excluded.base_revision,revision=excluded.revision,updated_at=now();
  return expected_revision+1;
end $$;

revoke all on function public.pageforge_read_builder_record(uuid,uuid,text),
  public.pageforge_save_builder_record(uuid,uuid,integer,integer,jsonb) from public,anon,authenticated;
grant execute on function public.pageforge_read_builder_record(uuid,uuid,text),
  public.pageforge_save_builder_record(uuid,uuid,integer,integer,jsonb) to authenticated;
