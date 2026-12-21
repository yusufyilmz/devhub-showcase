-- Structured menu content is optional on existing prose sections.
create function private.pageforge_menu_valid(menu jsonb) returns boolean
language plpgsql immutable set search_path = '' as $$
declare category jsonb; item jsonb;
begin
  if (jsonb_typeof(menu) = 'object' and menu - array['currency','categories'] = '{}'::jsonb
    and menu->>'currency' in ('EUR','GBP','USD','TRY') and jsonb_typeof(menu->'categories') = 'array') is not true then return false; end if;
  if jsonb_array_length(menu->'categories') > 12 then return false; end if;
  for category in select value from jsonb_array_elements(menu->'categories') loop
    if (jsonb_typeof(category) = 'object' and category - array['name','items'] = '{}'::jsonb
      and jsonb_typeof(category->'name') = 'string' and length(btrim(category->>'name')) between 1 and 120
      and jsonb_typeof(category->'items') = 'array') is not true then return false; end if;
    if jsonb_array_length(category->'items') > 30 then return false; end if;
    for item in select value from jsonb_array_elements(category->'items') loop
      if (jsonb_typeof(item) = 'object' and item - array['name','price','dietary'] = '{}'::jsonb
        and jsonb_typeof(item->'name') = 'string' and length(btrim(item->>'name')) between 1 and 120
        and (not item ? 'price' or (jsonb_typeof(item->'price') = 'number' and (item->>'price')::numeric between 0 and 100000))
        and (not item ? 'dietary' or (jsonb_typeof(item->'dietary') = 'string' and length(item->>'dietary') <= 120))) is not true then return false; end if;
    end loop;
  end loop;
  return true;
end;
$$;

alter table public.site_sections drop constraint site_sections_document_check;
alter table public.site_sections add constraint site_sections_document_check check ((
  jsonb_typeof(document) = 'object' and document->'schemaVersion' = '1'::jsonb
  and (not document ? 'heading' or (jsonb_typeof(document->'heading') = 'string' and length(document->>'heading') between 1 and 120))
  and case document->>'kind'
    when 'text' then jsonb_typeof(document->'body') = 'string' and length(document->>'body') <= 12000
      and document - array['schemaVersion','kind','heading','body','menu'] = '{}'::jsonb
      and (not document ? 'menu' or private.pageforge_menu_valid(document->'menu'))
    when 'hero' then document ? 'heading'
      and (not document ? 'body' or (jsonb_typeof(document->'body') = 'string' and length(document->>'body') <= 3000))
      and (not document ? 'image' or (
        jsonb_typeof(document->'image') = 'object' and (document->'image') - array['assetId','alt'] = '{}'::jsonb
        and jsonb_typeof(document#>'{image,assetId}') = 'string'
        and jsonb_typeof(document#>'{image,alt}') = 'string' and length(document#>>'{image,alt}') <= 240
      ))
      and document - array['schemaVersion','kind','heading','body','image'] = '{}'::jsonb
    when 'cta' then jsonb_typeof(document->'label') = 'string' and length(document->>'label') between 1 and 120
      and case document#>>'{destination,type}'
        when 'page' then jsonb_typeof(document#>'{destination,pageId}') = 'string'
          and (document->'destination') - array['type','pageId'] = '{}'::jsonb
        when 'external' then jsonb_typeof(document#>'{destination,url}') = 'string'
          and length(document#>>'{destination,url}') <= 2000
          and document#>>'{destination,url}' ~ '^https://[^/?#@[:space:]]+([/?#]|$)'
          and (document->'destination') - array['type','url'] = '{}'::jsonb
        else false end
      and document - array['schemaVersion','kind','heading','label','destination'] = '{}'::jsonb
    else false end
) is true);
