-- Layout IDs and content IDs have distinct namespaces. Only rewrite typed
-- identities and destinations, never authored text containing an old ID.
create function private.pageforge_copy_tree(node jsonb, ids jsonb, content_ids jsonb, self_link jsonb)
returns jsonb language plpgsql strict set search_path = '' as $$
declare
  result jsonb;
  pair record;
  replacement jsonb;
  key_value text;
begin
  case jsonb_typeof(node)
    when 'array' then
      select coalesce(jsonb_agg(private.pageforge_copy_tree(item,ids,content_ids,self_link)
        order by position),'[]'::jsonb) into result
        from jsonb_array_elements(node) with ordinality as items(item,position);
    when 'object' then
      result := '{}'::jsonb;
      for pair in select * from jsonb_each(node) loop
        key_value := pair.value #>> '{}';
        if pair.key in ('id','pinSlotId') then
          replacement := ids->key_value;
        elsif pair.key in ('sectionId','nodeId') then
          replacement := content_ids->key_value;
        elsif pair.key = 'pageId' then
          replacement := coalesce(self_link->key_value,pair.value);
        elsif pair.key = 'anchor' and key_value like 'section-%' and content_ids ? substr(key_value,9) then
          replacement := to_jsonb('section-' || (content_ids->>substr(key_value,9)));
        else
          replacement := private.pageforge_copy_tree(pair.value,ids,content_ids,self_link);
        end if;
        if replacement is null then raise exception 'Missing copy target' using errcode='22023'; end if;
        result := result || jsonb_build_object(pair.key,replacement);
      end loop;
    else result := node;
  end case;
  return result;
end;
$$;
revoke all on function private.pageforge_copy_tree(jsonb,jsonb,jsonb,jsonb) from public, anon, authenticated;

-- Called after manage_site_page, under its site and source locks. The allocation
-- receipt, original-editor copy and grouped copy all commit or roll back together.
create function private.pageforge_copy_design(target_site uuid, source_page uuid, copy_page uuid)
returns void language plpgsql set search_path = '' as $$
declare
  actor uuid := auth.uid();
  saved private.pageforge_builder_records%rowtype;
  copy_row public.site_pages%rowtype;
  layout_ids jsonb;
  content_ids jsonb;
  self_link jsonb := jsonb_build_object(source_page,copy_page);
  design jsonb;
begin
  select * into strict copy_row from public.site_pages
    where id=copy_page and site_id=target_site and owner_id=actor and archived_at is null;
  update public.site_sections set document=jsonb_set(document,'{destination,pageId}',to_jsonb(copy_page))
    where page_id=copy_page and site_id=target_site and owner_id=actor
      and document#>>'{destination,type}'='page' and document#>>'{destination,pageId}'=source_page::text;
  select * into saved from private.pageforge_builder_records
    where site_id=target_site and record_id=source_page and owner_id=actor and kind='page' for update;
  if not found then return; end if;
  if not exists (select from public.site_pages where id=source_page and site_id=target_site
      and owner_id=actor and archived_at is null and revision=saved.base_revision)
    then raise exception 'Source page changed' using errcode='40001'; end if;
  design := saved.document->'page';
  select coalesce(jsonb_object_agg(value#>>'{}',gen_random_uuid()),'{}'::jsonb) into layout_ids
    from jsonb_path_query(design->'document','$.**.id') as refs(value);
  select coalesce(jsonb_object_agg(value#>>'{}',gen_random_uuid()),'{}'::jsonb) into content_ids
    from jsonb_path_query(design->'sections','$.**.id') as refs(value);
  -- Reuse the normal writer to check assets, links, collection access and draft limits.
  perform public.pageforge_save_builder_record(target_site,copy_page,0,copy_row.revision,
    jsonb_build_object('kind','page','schemaVersion',1,'page',jsonb_build_object(
      'document',jsonb_set(private.pageforge_copy_tree(design->'document',layout_ids,content_ids,self_link),
        '{title}',copy_row.document->'title'),
      'sections',private.pageforge_copy_tree(design->'sections',content_ids,content_ids,self_link)
    )));
end;
$$;
revoke all on function private.pageforge_copy_design(uuid,uuid,uuid) from public, anon, authenticated;
