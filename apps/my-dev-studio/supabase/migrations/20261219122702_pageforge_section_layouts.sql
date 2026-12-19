-- Extend the existing write gate in place. The trigger, stored drafts and release
-- snapshots keep their identities. The save RPC still checks every poster assetId.
create or replace function private.pageforge_section_contract()
returns trigger language plpgsql set search_path = '' as $$
declare
  sections jsonb;
  section jsonb;
  doc jsonb;
  node jsonb;
  gradient jsonb;
  motion jsonb;
  timer jsonb;
  style jsonb;
  presentation jsonb;
  inquiry jsonb;
  collection text;
  required_kind text;
  targets jsonb[];
begin
  if new.kind = 'site' then return new; end if;
  sections := case when new.kind in ('page','page-template') then new.document#>'{page,sections}'
    else jsonb_build_array(new.document->'section') end;
  -- Identity is page-wide. V1 sections reserve their own ID but their items
  -- predate composition IDs. Strict traversal avoids implicit array unwrapping.
  if exists (
    select from (
      select value->'id' as id from jsonb_array_elements(sections)
      union all
      select obj->'id' from jsonb_array_elements(sections) s
        cross join lateral jsonb_path_query(s->'document','strict $.** ? (@.type() == "object")') obj
        where s#>'{document,schemaVersion}' = '2' and obj ? 'id'
    ) ids group by id having count(*) > 1
  ) then raise exception 'Duplicate section or content ID' using errcode='22023'; end if;

  for section in select value from jsonb_array_elements(sections) loop
    doc := section->'document';
    if doc->'schemaVersion' is distinct from '2'::jsonb then continue; end if;
    motion := doc#>'{background,motionMedia}';
    if motion is not null and (
      jsonb_typeof(motion) <> 'object'
      or motion - array['kind','assetId'] <> '{}'
      or coalesce(motion->>'kind','') not in ('gif','video')
      or jsonb_typeof(motion->'assetId') <> 'string'
    ) then raise exception 'Invalid background media' using errcode='22023'; end if;
    gradient := doc#>'{background,customGradient}';
    if jsonb_typeof(doc#>'{background,enabled}') <> 'boolean'
      or doc#>'{footer,linksLayout}' not in ('"row"','"grid"','"stack"')
      or (gradient is not null and (
        jsonb_typeof(gradient) <> 'object' or doc->'background' ? 'gradient'
        or coalesce(gradient->>'type','') not in ('linear','radial','layered-radial','spotlight-preview')
        or jsonb_typeof(gradient->'display') <> 'boolean'
        or exists (select from jsonb_each(gradient) field
          where field.key in ('opacity','width','height','x','y','angle') and (
            jsonb_typeof(field.value) <> 'number'
            or field.key in ('width','height') and (field.value <= '0' or field.value > '100')
            or field.key in ('x','y') and (field.value < '0' or field.value > '100')
            or field.key = 'opacity' and (field.value < '0' or field.value > '1')
            or field.key = 'angle' and (field.value < '-360' or field.value > '360')
          ))
      )) then raise exception 'Invalid section appearance' using errcode='22023'; end if;

    targets := '{}';
    for node in
      with recursive tree(item,depth) as (
        select value,0 from jsonb_array_elements(doc->'content')
        union all
        select child.value,depth+1 from tree cross join lateral
          jsonb_array_elements(item->'children') child where depth < 2 and item->>'kind'='group'
      ) select item from tree
    loop
      targets := array_append(targets, node->'id');
      if node->>'kind' = 'group' then
        collection := node->>'collection';
        if coalesce(node->>'layout','') not in ('stack','row','grid','split','masonry')
          or node->'smallScreens' not in ('"stack"','"keep"')
          or jsonb_typeof(node->'collection') <> 'string'
        then raise exception 'Invalid group layout' using errcode='22023'; end if;
        if collection is not null then
          required_kind := case
            when collection in ('bento','walkthrough','quotes','facts','metrics','steps','timeline',
              'basket','filtered-index','filtered-grid','search-hero','search-listings') then 'card'
            when collection in ('list','gallery','carousel','accordion','tabs','numbered','packages','comparison','index') then 'service'
          end;
          if required_kind is null or exists (select from jsonb_array_elements(node->'children') child
            where child->>'kind' is distinct from required_kind)
          then raise exception 'Invalid collection children' using errcode='22023'; end if;
        end if;
      elsif node->>'kind' = 'links' and node->'layout' not in ('"row"','"grid"','"stack"')
      then raise exception 'Invalid link layout' using errcode='22023'; end if;
      if node ? 'current' and (node->>'kind' <> 'card' or jsonb_typeof(node->'current') <> 'boolean')
        then raise exception 'Invalid milestone' using errcode='22023'; end if;
      timer := node->'countdown';
      if timer is not null then
        if node->>'kind' <> 'text' or jsonb_typeof(timer) <> 'object'
          or timer - array['target','timeZone','completion'] <> '{}'
          or jsonb_typeof(timer->'completion') is distinct from 'string'
          or (timer->>'completion') !~ '[^[:space:]]' or length(timer->>'completion') > 120
          or coalesce(timer->>'target','') !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]Z$'
          or coalesce(timer->>'timeZone','') !~ '^(UTC|[A-Za-z_]+(/[A-Za-z0-9_+-]+)+)$'
          or length(timer->>'timeZone') > 100
        then raise exception 'Invalid countdown' using errcode='22023'; end if;
        -- Resolve leap days and named time zones with PostgreSQL's date and zone tables.
        begin
          perform (timer->>'target')::timestamptz at time zone (timer->>'timeZone');
        exception when invalid_datetime_format or datetime_field_overflow or invalid_parameter_value then
          raise exception 'Invalid countdown date or zone' using errcode='22023';
        end;
      end if;
      style := node->'card';
      presentation := style->'presentation';
      if (presentation is not null and case presentation->>'kind'
          when 'content' then
            presentation - array['kind','descriptionRole','layout','overlay','size','tone','treatment'] <> '{}'
            or presentation->'descriptionRole' not in ('"author"','"metadata"')
            or presentation->'layout' not in ('"stacked"','"split"','"overlay"')
            or presentation->'overlay' not in ('"none"','"light"','"medium"','"heavy"','"gradient"')
            or presentation->'size' not in ('"sm"','"md"','"lg"','"xl"')
            or presentation->'tone' not in ('"semantic"','"media"')
            or presentation->'treatment' not in ('"default-empty"','"default-media"','"solid"','"gradient"','"minimal"')
          when 'project' then presentation - array['kind','descriptionRole'] <> '{}'
            or presentation->'descriptionRole' <> '"team"'
          when 'reveal' then presentation - array['kind','defaultOpen','style'] <> '{}'
            or jsonb_typeof(presentation->'defaultOpen') <> 'boolean'
            or presentation->'style' not in ('"quiet"','"standard"','"rich"')
          when 'text' then presentation - array['kind','defaultOpen'] <> '{}'
            or jsonb_typeof(presentation->'defaultOpen') <> 'boolean'
          when 'tools' then presentation - 'kind' <> '{}'
          when 'hover' then presentation - array['kind','width'] <> '{}'
            or presentation->'width' not in ('"default"','"wide"')
          else true end)
        or jsonb_typeof(style->'allowOverflow') <> 'boolean'
        or jsonb_typeof(style->'fullWidth') <> 'boolean'
        or jsonb_typeof(style->'accentSize') <> 'number'
        or style->'accentSize' <= '0' or style->'accentSize' > '32'
      then raise exception 'Invalid card appearance' using errcode='22023'; end if;
      inquiry := node->'inquiry';
      if (node ?| array['inquiry','format'] and node->>'kind' <> 'text')
        or (node ? 'binding' and node ? 'format')
        or node->'format' <> '"markdown"'
        or (inquiry is not null and (
          jsonb_typeof(inquiry) <> 'object' or inquiry - 'recipient' <> '{}'
          or jsonb_typeof(inquiry->'recipient') <> 'string'
          or length(inquiry->>'recipient') > 254
          or inquiry->>'recipient' !~ '^([A-Za-z0-9_''+-]+\.)*[A-Za-z0-9_''+-]*[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$'
        ))
      then raise exception 'Invalid text options' using errcode='22023'; end if;
    end loop;
    if exists (select from jsonb_path_query(section,'$.**.nodeId') ref
      where (ref = any(targets)) is not true)
    then raise exception 'Missing local section target' using errcode='22023'; end if;
  end loop;
  return new;
end $$;

revoke all on function private.pageforge_section_contract() from public, anon, authenticated;

-- Keep snapshots immutable. Old grants can include media from a disabled
-- background even on a page with no hidden cards. Apply the same section
-- projection to both reads, before checking the release's image grants.
create or replace function private.pageforge_project_content(content jsonb, collections jsonb, lang text) returns jsonb
language sql immutable set search_path = '' as $$
  select jsonb_set(content, '{sections}', coalesce(jsonb_agg(
    case when s#>>'{document,kind}' = 'composition' then
      jsonb_set(s, '{document}', case when collections is null then
        private.pageforge_visible_section(s->'document')
      else jsonb_set(private.pageforge_visible_section(s->'document'), '{content}',
        private.pageforge_project_nodes(s#>'{document,content}', collections, lang)) end)
    else s end order by position
  ), '[]'::jsonb))
  from jsonb_array_elements(content->'sections') with ordinality t(s,position)
$$;

create or replace function private.pageforge_shown_assets(target_release uuid) returns table(asset_id uuid)
language sql stable set search_path = '' as $$
  select distinct used.asset_id
  from private.pageforge_release_pages p
  cross join lateral private.pageforge_section_asset_ids(
    private.pageforge_project_content(p.content, null, null)
  ) used(asset_id)
  join private.pageforge_release_assets grant_row
    on grant_row.release_id = p.release_id and grant_row.asset_id = used.asset_id
  where p.release_id = target_release
$$;

revoke all on function private.pageforge_project_content(jsonb,jsonb,text),
  private.pageforge_shown_assets(uuid) from public, anon, authenticated;
