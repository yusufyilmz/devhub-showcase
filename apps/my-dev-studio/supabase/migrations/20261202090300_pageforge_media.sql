-- Pilot renditions are small, private PNGs. Keep their bytes out of draft and release JSON.
create table private.pageforge_assets (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null,
  owner_id uuid not null,
  label text not null check (length(label) between 1 and 120),
  rendition bytea not null check (
    octet_length(rendition) between 45 and 2097152
    and substring(rendition for 8) = decode('89504e470d0a1a0a', 'hex')
  ),
  created_at timestamptz not null default now(),
  approved_at timestamptz,
  revoked_at timestamptz,
  foreign key (site_id, owner_id) references public.sites(id, owner_id) on delete cascade
);
create index pageforge_assets_site_idx on private.pageforge_assets(site_id);
alter table private.pageforge_assets enable row level security;
revoke all on private.pageforge_assets from public, anon, authenticated;

create function private.lock_pageforge_site(target_site uuid) returns public.sites
language plpgsql set search_path = '' as $$
declare
  result public.sites%rowtype;
begin
  select * into result from public.sites
  where id = target_site and owner_id = auth.uid() and archived_at is null for update;
  if not found then raise exception 'Site not found' using errcode = 'P0002'; end if;
  return result;
end;
$$;
revoke all on function private.lock_pageforge_site(uuid) from public, anon, authenticated;

create function public.pageforge_upload_asset(target_site uuid, asset_label text, png_base64 text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  owner uuid := auth.uid();
  image bytea;
  result uuid;
begin
  if png_base64 is null or length(png_base64) > 2796204 then
    raise exception 'Image exceeds upload limit' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(owner::text, 912));
  perform private.lock_pageforge_site(target_site);
  image := decode(png_base64, 'base64');
  if (select coalesce(sum(octet_length(rendition)), 0) from private.pageforge_assets where owner_id = owner) + octet_length(image) > 100000000 then
    raise exception 'Image storage limit reached' using errcode = '22023';
  end if;
  if (select count(*) from private.pageforge_assets where site_id = target_site) >= 100 then
    raise exception 'Site image limit reached' using errcode = '22023';
  end if;
  insert into private.pageforge_assets(site_id, owner_id, label, rendition)
    values (target_site, owner, btrim(asset_label), image) returning id into result;
  return result;
end;
$$;

create function public.pageforge_list_assets(target_site uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', asset.id, 'label', asset.label, 'bytes', octet_length(asset.rendition),
    'status', case when asset.revoked_at is not null then 'revoked'
                   when asset.approved_at is not null then 'approved' else 'pending' end
  ) order by asset.created_at desc, asset.id), '[]'::jsonb)
  from private.pageforge_assets asset join public.sites site on site.id = asset.site_id
  where asset.site_id = target_site and asset.owner_id = auth.uid() and site.archived_at is null
$$;

create function public.pageforge_set_asset_approval(target_site uuid, target_asset uuid, approved boolean) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  perform private.lock_pageforge_site(target_site);
  update private.pageforge_assets
    set approved_at = case when approved then coalesce(approved_at, now()) else approved_at end,
        revoked_at = case when approved then null else coalesce(revoked_at, now()) end
    where id = target_asset and site_id = target_site and owner_id = auth.uid();
  if not found then raise exception 'Image not found' using errcode = 'P0002'; end if;
  return approved;
end;
$$;

create function public.pageforge_read_draft_asset(target_site uuid, target_asset uuid) returns text
language sql stable security definer set search_path = '' as $$
  select encode(asset.rendition, 'base64')
  from private.pageforge_assets asset join public.sites site on site.id = asset.site_id
  where asset.site_id = target_site and asset.id = target_asset and asset.owner_id = auth.uid()
    and asset.revoked_at is null and site.archived_at is null
$$;

revoke all on function public.pageforge_upload_asset(uuid, text, text), public.pageforge_list_assets(uuid),
  public.pageforge_set_asset_approval(uuid, uuid, boolean), public.pageforge_read_draft_asset(uuid, uuid) from public, anon, authenticated;
grant execute on function public.pageforge_upload_asset(uuid, text, text), public.pageforge_list_assets(uuid),
  public.pageforge_set_asset_approval(uuid, uuid, boolean), public.pageforge_read_draft_asset(uuid, uuid) to authenticated;

-- The reference is relationally checked on every saved section, including direct RPC edits.
alter table public.site_sections drop constraint site_sections_document_check;
alter table public.site_sections add constraint site_sections_document_check check ((
  jsonb_typeof(document) = 'object' and document->'schemaVersion' = '1'::jsonb
  and (not document ? 'heading' or (jsonb_typeof(document->'heading') = 'string' and length(document->>'heading') between 1 and 120))
  and case document->>'kind'
    when 'text' then jsonb_typeof(document->'body') = 'string' and length(document->>'body') <= 12000
      and document - array['schemaVersion','kind','heading','body'] = '{}'::jsonb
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

create function private.check_pageforge_section_asset() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.document ? 'image' and not exists (
    select 1 from private.pageforge_assets asset
    where asset.id = (new.document#>>'{image,assetId}')::uuid
      and asset.site_id = new.site_id and asset.owner_id = new.owner_id
  ) then raise exception 'Image must belong to this site' using errcode = '22023'; end if;
  return new;
end;
$$;
revoke all on function private.check_pageforge_section_asset() from public, anon, authenticated;
create trigger pageforge_section_asset before insert or update of document on public.site_sections
  for each row execute function private.check_pageforge_section_asset();
