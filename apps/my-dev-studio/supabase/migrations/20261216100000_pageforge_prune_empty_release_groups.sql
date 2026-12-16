-- Keep link validation in step with the renderer. Existing snapshots are immutable.
create or replace function private.pageforge_visible_nodes(nodes jsonb) returns jsonb
language sql immutable set search_path = '' as $$
  with visible as materialized (
    select position, case when node->>'kind' = 'group' then
      jsonb_set(node, '{children}', private.pageforge_visible_nodes(node->'children'))
      else node end as item
    from jsonb_array_elements(nodes) with ordinality n(node, position)
    where node->'enabled' is distinct from 'false'::jsonb
      and (node->'visibility' @> '{"desktop":false,"tablet":false,"phone":false}') is not true
  )
  select coalesce(jsonb_agg(item order by position), '[]'::jsonb)
  from visible
  where item->>'kind' <> 'group' or item->'children' <> '[]'::jsonb
$$;

revoke all on function private.pageforge_visible_nodes(jsonb) from public, anon, authenticated;
