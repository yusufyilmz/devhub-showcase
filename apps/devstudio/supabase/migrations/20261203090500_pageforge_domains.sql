create table private.pageforge_domains (
  hostname text primary key check (
    length(hostname) <= 253 and hostname ~ '^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$'
    and hostname !~ '(\.|^)(localhost|local|internal|invalid|test|example|onion)$'
    and hostname !~ '(\.|^)vercel\.app$'
  ),
  site_id uuid not null,
  owner_id uuid not null,
  challenge uuid not null default gen_random_uuid(),
  created_at timestamptz not null default now(),
  verified_at timestamptz,
  verified_until timestamptz,
  detached_at timestamptz,
  foreign key (site_id, owner_id) references public.sites(id, owner_id) on delete cascade
);
create unique index pageforge_one_domain_per_site
  on private.pageforge_domains(site_id) where detached_at is null;
revoke all on private.pageforge_domains from public, anon, authenticated;
create trigger pageforge_domain_write_gate before insert on private.pageforge_domains
  for each row execute function private.pageforge_check_draft_writes();

create function public.pageforge_domain_claim(target_site uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('hostname', item.hostname, 'challenge', item.challenge,
    'verifiedUntil', item.verified_until,
    'active', coalesce(item.verified_until > now() and (private.pageforge_capacity_for(item.owner_id)).plan = 'pro', false))
  from private.pageforge_domains item
  join public.sites site on site.id = item.site_id and site.owner_id = auth.uid() and site.archived_at is null
  where item.site_id = target_site and item.detached_at is null
$$;

create function public.pageforge_change_domain(target_site uuid, operation text, hostname text default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  site public.sites := private.lock_pageforge_site(target_site);
begin
  if operation = 'detach' then
    update private.pageforge_domains set detached_at = now()
      where site_id = target_site and detached_at is null;
    return null;
  end if;
  if operation <> 'claim' or hostname is null then
    raise exception 'Invalid hostname claim' using errcode = '22023';
  end if;
  if (private.pageforge_capacity_for(site.owner_id)).plan <> 'pro' then
    raise exception 'Custom domains require Premium' using errcode = 'PFG01';
  end if;
  if exists (select 1 from private.pageforge_domains item where item.site_id = target_site
      and item.hostname = pageforge_change_domain.hostname and item.detached_at is null) then
    return public.pageforge_domain_claim(target_site);
  end if;
  delete from private.pageforge_domains item where item.hostname = pageforge_change_domain.hostname
    and (item.detached_at is not null or (item.verified_at is null and item.created_at < now() - interval '1 day'));
  insert into private.pageforge_domains(hostname, site_id, owner_id) values (hostname, target_site, site.owner_id);
  return public.pageforge_domain_claim(target_site);
end;
$$;

create function public.pageforge_finish_domain(target_site uuid, hostname text, challenge text, matches boolean) returns boolean
language plpgsql security definer set search_path = '' as $$
declare actor uuid;
begin
  select owner_id into actor from public.sites where id = target_site and archived_at is null for update;
  if (private.pageforge_capacity_for(actor)).plan <> 'pro' or actor is null then return false; end if;
  if not exists (
    select 1 from private.pageforge_rollout flags where flags.singleton and flags.writes_enabled
      and (not flags.invited_only or exists (select 1 from private.pageforge_invites where account_id = actor))
  ) then return false; end if;
  update private.pageforge_domains item set
    verified_at = case when matches then coalesce(item.verified_at, now()) else item.verified_at end,
    verified_until = case when matches then now() + interval '7 days' else now() end
  where item.site_id = target_site and item.hostname = pageforge_finish_domain.hostname
    and item.detached_at is null and item.challenge::text = pageforge_finish_domain.challenge;
  return found and matches;
end;
$$;

create function public.pageforge_domain_route(hostname text default null, target_handle text default null) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('active', status.active, 'handle', site.handle, 'hostname', item.hostname)
  from private.pageforge_domains item
  join public.sites site on site.id = item.site_id and site.archived_at is null and site.active_release_id is not null
  cross join lateral (
    select item.detached_at is null and item.verified_until > now()
      and (private.pageforge_capacity_for(item.owner_id)).plan = 'pro' as active
  ) status
  where item.verified_at is not null and (
    ($1 is not null and $2 is null and item.hostname = $1)
    or ($1 is null and $2 is not null and site.handle = $2 and status.active)
  )
$$;

revoke all on function public.pageforge_domain_claim(uuid), public.pageforge_change_domain(uuid,text,text),
  public.pageforge_finish_domain(uuid,text,text,boolean), public.pageforge_domain_route(text,text)
  from public, anon, authenticated;
grant execute on function public.pageforge_domain_claim(uuid), public.pageforge_change_domain(uuid,text,text) to authenticated;
grant execute on function public.pageforge_finish_domain(uuid,text,text,boolean) to service_role;
grant execute on function public.pageforge_domain_route(text,text) to anon, authenticated;
