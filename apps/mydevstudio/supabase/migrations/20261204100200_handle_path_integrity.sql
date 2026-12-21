-- Keep public identities stable and reject per-site path collisions at write time.
-- No existing claim is renamed or deleted. Stop for explicit collision resolution.
do $$
declare collisions jsonb;
begin
  with paths as (
    select site_id, slug as path, 'page' as kind, id::text as target from public.site_pages
    union all select site_id, slug, 'collection', slug from private.pageforge_collections
    union all select site_id, path, 'page', page_id::text from private.pageforge_path_claims
  ), invalid as (
    select site_id, path, jsonb_agg(distinct jsonb_build_object('kind',kind,'target',target)) as claims
    from paths where path <> '' group by site_id, path
    having count(distinct (kind,target)) > 1
      or path in ('en','tr','access','chat','cv.pdf','icon.svg','share.png','edit','homepage','review','studio')
  )
  select jsonb_agg(to_jsonb(invalid) order by site_id, path) into collisions from invalid;
  if collisions is not null then
    raise exception 'Resolve site path collisions before this migration: %', collisions using errcode = '23505';
  end if;
end $$;

create or replace function private.claim_site_handle() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.handle is not null then
    insert into private.handle_claims(handle,kind,owner_id,target_id)
      values(new.handle,'site',new.owner_id,new.id::text)
    on conflict(handle) do update set owner_id = excluded.owner_id
      where handle_claims.kind = 'site' and handle_claims.target_id = excluded.target_id;
    if not found then raise exception 'Handle is already claimed' using errcode = '23505'; end if;
  end if;
  -- Previous names stay attached to the same site, including any ownership change.
  update private.handle_claims set owner_id = new.owner_id
    where kind = 'site' and target_id = new.id::text and owner_id is distinct from new.owner_id;
  return new;
end $$;

create function private.pageforge_guard_shared_path() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- All page types (including future installed app pages) and collections use
  -- the same site lock. An app's suggested slug is not a permanent reservation.
  perform 1 from public.sites where id = new.site_id for update;
  if new.slug in ('en','tr','access','chat','cv.pdf','icon.svg','share.png','edit','homepage','review','studio') then
    raise exception 'Path is reserved' using errcode = '23505';
  end if;
  if tg_table_schema = 'public' then
    if exists(select 1 from private.pageforge_collections where site_id = new.site_id and slug = new.slug)
      or exists(select 1 from private.pageforge_path_claims where site_id = new.site_id and path = new.slug and page_id <> new.id)
    then raise exception 'Path is already claimed' using errcode = '23505'; end if;
  else
    if exists(select 1 from public.site_pages where site_id = new.site_id and slug = new.slug)
      or exists(select 1 from private.pageforge_path_claims where site_id = new.site_id and path = new.slug)
    then raise exception 'Path is already claimed' using errcode = '23505'; end if;
  end if;
  return new;
end $$;

create trigger pageforge_guard_shared_path before insert or update of slug on public.site_pages
  for each row execute function private.pageforge_guard_shared_path();
create trigger pageforge_guard_shared_path before insert or update of slug on private.pageforge_collections
  for each row execute function private.pageforge_guard_shared_path();

revoke all on function private.pageforge_guard_shared_path() from public, anon, authenticated;
