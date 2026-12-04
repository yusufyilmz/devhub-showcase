-- Deployment-controlled allocation policy. Reads and edits to existing drafts do not use capacity.
create table private.pageforge_capacity_policy (
  plan text primary key check (plan in ('free', 'pro')),
  sites integer not null check (sites > 0),
  pages integer not null check (pages between 1 and 50),
  asset_bytes bigint not null check (asset_bytes > 0),
  assets_per_site integer not null check (assets_per_site > 0)
);
insert into private.pageforge_capacity_policy values
  ('free', 1, 5, 100000000, 100), ('pro', 3, 50, 2000000000, 1000);
revoke all on private.pageforge_capacity_policy from public, anon, authenticated;

create function private.pageforge_capacity_for(account uuid)
returns private.pageforge_capacity_policy
language sql stable security definer set search_path = '' as $$
  select policy from private.pageforge_capacity_policy policy
  where policy.plan = case when exists (
    select 1 from public.billing_entitlements billing where billing.account_id = account
      and billing.plan = 'pro' and billing.status in ('active', 'trialing')
      and billing.period_start <= now() and billing.period_end > now()
  ) then 'pro' else 'free' end
$$;

create or replace function private.pageforge_check_site_count() returns trigger
language plpgsql security definer set search_path = '' as $$
declare quota private.pageforge_capacity_policy;
begin
  if new.archived_at is not null then return new; end if;
  if tg_op = 'UPDATE' then
    if old.archived_at is null then return new; end if;
  end if;
  perform pg_advisory_xact_lock(hashtextextended(new.owner_id::text, 913));
  quota := private.pageforge_capacity_for(new.owner_id);
  if (select count(*) from public.sites where owner_id = new.owner_id and archived_at is null) >= quota.sites then
    raise exception 'Site capacity reached' using errcode = 'PFG01';
  end if;
  return new;
end;
$$;
drop trigger pageforge_check_site_count on public.sites;
create trigger pageforge_check_site_count before insert or update of archived_at on public.sites
  for each row execute function private.pageforge_check_site_count();

create function private.pageforge_check_page_count() returns trigger
language plpgsql security definer set search_path = '' as $$
declare quota private.pageforge_capacity_policy;
begin
  if new.archived_at is not null then return new; end if;
  if tg_op = 'UPDATE' then
    if old.archived_at is null then return new; end if;
  end if;
  -- All management, template and restore paths serialize on the same site row.
  perform 1 from public.sites where id = new.site_id and owner_id = new.owner_id for update;
  quota := private.pageforge_capacity_for(new.owner_id);
  if (select count(*) from public.site_pages where site_id = new.site_id and archived_at is null) >= quota.pages then
    raise exception 'Page capacity reached' using errcode = 'PFG01';
  end if;
  return new;
end;
$$;
create trigger pageforge_check_page_count before insert or update of archived_at on public.site_pages
  for each row execute function private.pageforge_check_page_count();

create function public.pageforge_usage(target_site uuid default null) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'plan', quota.plan,
    'sites', jsonb_build_object('used', (select count(*) from public.sites where owner_id = auth.uid() and archived_at is null), 'limit', quota.sites),
    'pages', jsonb_build_object('used', (select count(*) from public.site_pages where site_id = target_site and owner_id = auth.uid() and archived_at is null), 'limit', quota.pages),
    'storage', jsonb_build_object('used', (select coalesce(sum(octet_length(rendition)), 0) from private.pageforge_assets where owner_id = auth.uid()), 'limit', quota.asset_bytes),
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
  if (select coalesce(sum(octet_length(rendition)), 0) from private.pageforge_assets where owner_id = owner) + octet_length(image) > quota.asset_bytes
    or (select count(*) from private.pageforge_assets where site_id = target_site) >= quota.assets_per_site then
    raise exception 'Image capacity reached' using errcode = 'PFG01';
  end if;
  insert into private.pageforge_assets(site_id, owner_id, label, rendition)
    values (target_site, owner, btrim(asset_label), image) returning id into result;
  return result;
end;
$$;

create function public.pageforge_restore_draft_page(target_site uuid, target_page uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
begin
  perform private.lock_pageforge_site(target_site);
  -- A successful repeat is harmless and never increments the usage count.
  update public.site_pages set archived_at = null
  where id = target_page and site_id = target_site and owner_id = auth.uid() and archived_at is not null;
  if not found and not exists (
    select 1 from public.site_pages where id = target_page and site_id = target_site and owner_id = auth.uid()
  ) then raise exception 'Page not found' using errcode = 'P0002'; end if;
  return target_page;
end;
$$;
revoke all on function private.pageforge_capacity_for(uuid), private.pageforge_check_page_count(),
  public.pageforge_usage(uuid), public.pageforge_restore_draft_page(uuid, uuid) from public, anon, authenticated;
grant execute on function public.pageforge_usage(uuid), public.pageforge_restore_draft_page(uuid, uuid) to authenticated;

create table private.pageforge_allocations (
  owner_id uuid not null references auth.users(id) on delete cascade,
  request_id uuid not null,
  signature text not null,
  result uuid not null,
  created_at timestamptz not null default now(),
  primary key (owner_id, request_id)
);
revoke all on private.pageforge_allocations from public, anon, authenticated;

-- UI retries reuse the same submitted request ID. Only committed operations consume it.
create function public.pageforge_allocate(request_id uuid, operation text, input jsonb, template_draft jsonb default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  signature text := md5(jsonb_build_array(operation, input)::text);
  prior private.pageforge_allocations%rowtype;
  allocated uuid;
begin
  if actor is null then raise exception 'Sign in before allocating a resource' using errcode = '42501'; end if;
  if request_id is null then raise exception 'Missing request ID' using errcode = '22023'; end if;
  perform pg_advisory_xact_lock(hashtextextended(actor::text || ':' || request_id::text, 916));
  select * into prior from private.pageforge_allocations entry
    where entry.owner_id = actor and entry.request_id = pageforge_allocate.request_id;
  if found then
    if prior.signature <> signature then
      raise exception 'Request ID already used for another allocation' using errcode = '23505';
    end if;
    return prior.result;
  end if;

  case operation
    when 'site' then
      insert into public.sites(owner_id, handle, settings) values (actor, input->>'handle', input->'settings') returning id into allocated;
    when 'create', 'duplicate' then
      allocated := public.manage_site_page((input->>'site')::uuid, operation, (input->>'page')::uuid, input->>'title', input->>'slug');
    when 'template' then
      allocated := public.pageforge_apply_template(input->>'key', input->>'handle',
        template_draft->'settings', template_draft->'pages', (input->>'site')::uuid);
    when 'image' then
      allocated := public.pageforge_upload_asset((input->>'site')::uuid, input->>'label', input->>'png');
    else raise exception 'Unknown allocation operation' using errcode = '22023';
  end case;
  insert into private.pageforge_allocations values (actor, request_id, signature, allocated);
  return allocated;
end;
$$;
revoke all on function public.pageforge_allocate(uuid, text, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.pageforge_allocate(uuid, text, jsonb, jsonb) to authenticated;
