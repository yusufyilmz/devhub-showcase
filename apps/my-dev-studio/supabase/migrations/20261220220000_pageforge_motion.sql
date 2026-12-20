-- A motion background and its poster share one private asset ID, owner, approval,
-- write gate and revocation. A still image never gains a clip after allocation.
alter table private.pageforge_assets add column motion bytea check (
  octet_length(motion) between 16 and 2097152
  and substring(motion from 5 for 4) = decode('66747970','hex')
);

create function private.pageforge_storage_bytes(account uuid) returns bigint
language sql stable set search_path = '' as $$
  select coalesce(sum(octet_length(rendition) + coalesce(octet_length(motion),0)),0)
  from private.pageforge_assets where owner_id=account
$$;
revoke all on function private.pageforge_storage_bytes(uuid) from public, anon, authenticated;

-- Both regular uploads and owner usage must account for the paired bytes.
create or replace function public.pageforge_usage(target_site uuid default null) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'plan', quota.plan,
    'sites', jsonb_build_object('used', (select count(*) from public.sites where owner_id = auth.uid() and archived_at is null), 'limit', quota.sites),
    'pages', jsonb_build_object('used', (select count(*) from public.site_pages where site_id = target_site and owner_id = auth.uid() and archived_at is null), 'limit', quota.pages),
    'storage', jsonb_build_object('used', private.pageforge_storage_bytes(auth.uid()), 'limit', quota.asset_bytes),
    'images', jsonb_build_object('used', (select count(*) from private.pageforge_assets where site_id = target_site and owner_id = auth.uid()), 'limit', quota.assets_per_site)
  )
  from private.pageforge_capacity_for(auth.uid()) quota
  where auth.uid() is not null
    and (target_site is null or exists (select 1 from public.sites where id = target_site and owner_id = auth.uid() and archived_at is null))
$$;

create or replace function public.pageforge_upload_asset(target_site uuid, asset_label text, png_base64 text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  owner uuid := auth.uid();
  image bytea;
  result uuid;
  quota private.pageforge_capacity_policy;
begin
  if png_base64 is null or length(png_base64) > 2796204 then
    raise exception 'Image exceeds upload limit' using errcode = '22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(owner::text, 912));
  perform private.lock_pageforge_site(target_site);
  quota := private.pageforge_capacity_for(owner);
  image := decode(png_base64, 'base64');
  if private.pageforge_storage_bytes(owner) + octet_length(image) > quota.asset_bytes
    or (select count(*) from private.pageforge_assets where site_id = target_site) >= quota.assets_per_site then
    raise exception 'Image capacity reached' using errcode = 'PFG01';
  end if;
  insert into private.pageforge_assets(site_id, owner_id, label, rendition)
    values (target_site, owner, btrim(asset_label), image) returning id into result;
  return result;
end;
$$;

create or replace function public.pageforge_list_assets(target_site uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', asset.id, 'label', asset.label, 'motion', asset.motion is not null,
    'bytes', octet_length(asset.rendition) + coalesce(octet_length(asset.motion),0),
    'status', case when asset.revoked_at is not null then 'revoked'
                   when asset.approved_at is not null then 'approved' else 'pending' end
  ) order by asset.created_at desc, asset.id), '[]'::jsonb)
  from private.pageforge_assets asset join public.sites site on site.id = asset.site_id and site.owner_id = asset.owner_id
  where asset.site_id = target_site and asset.owner_id = auth.uid() and site.archived_at is null
$$;

create function public.pageforge_upload_motion(
  target_site uuid, asset_label text, png_base64 text, mp4_base64 text, request_id uuid
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  video bytea;
  poster uuid;
  replay boolean;
  box_size bigint;
begin
  if actor is null then raise exception 'Sign in before uploading' using errcode='42501'; end if;
  if request_id is null or png_base64 is null or octet_length(png_base64)>2796204
    or mp4_base64 is null or octet_length(mp4_base64)>2796204
    or asset_label is null or length(btrim(asset_label)) not between 1 and 120 then
    raise exception 'Invalid paired upload' using errcode='22023';
  end if;
  video := decode(mp4_base64,'base64');
  if octet_length(video) not between 16 and 2097152
    or substring(video from 5 for 4) <> decode('66747970','hex') then
    raise exception 'Expected an MP4 file header' using errcode='22023';
  end if;
  box_size := ('x' || encode(substring(video for 4),'hex'))::bit(32)::bigint;
  if box_size not between 16 and octet_length(video) or box_size % 4 <> 0 then
    raise exception 'Invalid MP4 file type box' using errcode='22023';
  end if;

  -- Match the standard allocator lock order. Checking the receipt under its
  -- lock distinguishes a new poster from a replay, including direct image RPCs.
  perform pg_advisory_xact_lock(hashtextextended(actor::text || ':' || request_id::text,916));
  select exists (select from private.pageforge_allocations a
    where a.owner_id=actor and a.request_id=pageforge_upload_motion.request_id) into replay;
  if replay then perform private.lock_pageforge_site(target_site); end if;
  poster := public.pageforge_allocate(request_id,'image',jsonb_build_object(
    'site',target_site,'label',asset_label,'png',png_base64,'motion',true
  ));
  if replay then
    if not exists (select from private.pageforge_assets a where a.id=poster
      and a.owner_id=actor and a.site_id=target_site and a.motion=video
      and a.label=btrim(asset_label) and a.rendition=decode(png_base64,'base64')) then
      raise exception 'Request already used for a different upload' using errcode='23505';
    end if;
    return poster;
  end if;

  -- pageforge_allocate acquired the owner's storage lock. The transaction
  -- rolls back the poster and its receipt as well if the clip does not fit.
  if private.pageforge_storage_bytes(actor) + octet_length(video) >
    (private.pageforge_capacity_for(actor)).asset_bytes then
    raise exception 'Image capacity reached' using errcode='PFG01';
  end if;
  update private.pageforge_assets set motion=video
    where id=poster and owner_id=actor and site_id=target_site and motion is null
      and approved_at is null and revoked_at is null;
  if not found then raise exception 'Poster unavailable' using errcode='P0002'; end if;
  return poster;
end $$;

-- Only the page itself and top-level layout rows can request background playback.
create function private.pageforge_motion_backgrounds(doc jsonb) returns setof jsonb
language sql immutable set search_path = '' as $$
  select item from (
    select doc item
    union all select value from jsonb_array_elements(doc->'groups')
  ) backgrounds where item->'backgroundMotion'='true'::jsonb
$$;
revoke all on function private.pageforge_motion_backgrounds(jsonb) from public, anon, authenticated;

create function private.pageforge_check_motion_backgrounds() returns trigger
language plpgsql set search_path = '' as $$
begin
  if exists (
    select from private.pageforge_motion_backgrounds(new.document#>'{page,document}') b
    where not exists (select from private.pageforge_assets a
      where a.id::text=b->>'backgroundAssetId' and a.site_id=new.site_id
        and a.owner_id=new.owner_id and a.revoked_at is null and a.motion is not null)
  ) then raise exception 'Background needs a paired poster' using errcode='22023'; end if;
  return new;
end $$;
revoke all on function private.pageforge_check_motion_backgrounds() from public, anon, authenticated;
create trigger pageforge_check_motion_backgrounds before insert or update of document
  on private.pageforge_builder_records for each row when (new.kind='page')
  execute function private.pageforge_check_motion_backgrounds();

create function public.pageforge_read_draft_motion(target_site uuid,target_asset uuid) returns text
language sql stable security definer set search_path = '' as $$
  select encode(a.motion,'base64') from private.pageforge_assets a
  join public.sites s on s.id=a.site_id and s.owner_id=a.owner_id
  where a.site_id=target_site and a.id=target_asset and a.owner_id=auth.uid()
    and s.archived_at is null and a.revoked_at is null
$$;

create function public.pageforge_read_public_motion(target_handle text,target_asset uuid) returns text
language sql stable security definer set search_path = '' as $$
  select encode(a.motion,'base64')
  from public.sites s
  join private.pageforge_releases r on r.id=s.active_release_id and r.site_id=s.id and r.owner_id=s.owner_id
  join private.pageforge_assets a on a.site_id=s.id and a.owner_id=s.owner_id and a.id=target_asset
  where s.handle=target_handle and s.archived_at is null
    and a.motion is not null and a.approved_at is not null and a.revoked_at is null
    and exists (select from private.pageforge_shown_assets(r.id) shown where shown.asset_id=target_asset)
    and exists (
      select from private.pageforge_release_pages p
      cross join lateral private.pageforge_motion_backgrounds(p.content->'document') b
      where p.release_id=r.id and b->>'backgroundAssetId'=a.id::text
    )
$$;

revoke all on function public.pageforge_upload_motion(uuid,text,text,text,uuid),
  public.pageforge_read_draft_motion(uuid,uuid),public.pageforge_read_public_motion(text,uuid)
  from public, anon, authenticated;
grant execute on function public.pageforge_upload_motion(uuid,text,text,text,uuid),
  public.pageforge_read_draft_motion(uuid,uuid) to authenticated;
grant execute on function public.pageforge_read_public_motion(text,uuid) to anon, authenticated;
