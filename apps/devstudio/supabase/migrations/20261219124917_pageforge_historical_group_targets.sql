create or replace function private.pageforge_project_nodes(nodes jsonb, collections jsonb, lang text) returns jsonb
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
      -- A released page may reference a group stored empty by an older publisher.
      -- Keep its target on reads only. Never restore groups emptied by redaction.
      if children = '[]'::jsonb
        and (collections is null or node->'children' is distinct from '[]'::jsonb)
      then continue; end if;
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

revoke all on function private.pageforge_project_nodes(jsonb,jsonb,text) from public, anon, authenticated;
