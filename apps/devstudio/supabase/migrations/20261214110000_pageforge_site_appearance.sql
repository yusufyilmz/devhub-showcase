-- Appearance is part of the reviewed settings snapshot. The application validates
-- each preference against the same finite choices as page and section overrides.
alter table public.sites drop constraint sites_settings_check;
alter table public.sites
  add constraint sites_settings_check check ((
    jsonb_typeof(settings) = 'object' and settings->'schemaVersion' = '1'::jsonb
    and jsonb_typeof(settings->'title') = 'string' and length(settings->>'title') between 1 and 120
    and settings->>'theme' in ('system', 'light', 'dark')
    and jsonb_typeof(settings->'homePageId') in ('null', 'string')
    and jsonb_typeof(settings->'navigation') = 'array'
    and (not settings ? 'footer' or (jsonb_typeof(settings->'footer') = 'string' and length(settings->>'footer') <= 300))
    and (not settings ? 'language' or (length(settings->>'language') <= 35 and settings->>'language' ~ '^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$'))
    and (not settings ? 'appearance' or (
      jsonb_typeof(settings->'appearance') = 'object'
      and not (settings->'appearance' ? 'mode')
      and octet_length((settings->'appearance')::text) <= 8192
      and not jsonb_path_exists(settings->'appearance', '$.* ? (@.type() != "string")')
    ))
    and settings - array['schemaVersion','title','theme','language','homePageId','navigation','footer','translations','appearance'] = '{}'::jsonb
  ) is true);
