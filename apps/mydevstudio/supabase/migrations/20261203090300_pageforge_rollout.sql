create table private.pageforge_rollout (
  singleton boolean primary key default true check (singleton),
  writes_enabled boolean not null default true,
  publishing_enabled boolean not null default true,
  invited_only boolean not null default false
);
insert into private.pageforge_rollout default values;

create table private.pageforge_invites (
  account_id uuid primary key references auth.users(id) on delete cascade
);

create table private.pageforge_events (
  id bigint generated always as identity primary key,
  occurred_at timestamptz not null default now(),
  site_id uuid not null,
  release_id uuid,
  action text not null check (action in ('draft', 'publish', 'repeat_publish', 'withdraw', 'restore'))
);
create index pageforge_events_site_idx on private.pageforge_events(site_id, occurred_at desc);
revoke all on private.pageforge_rollout, private.pageforge_invites, private.pageforge_events
  from public, anon, authenticated;
grant select, update on private.pageforge_rollout to service_role;
grant select, insert, delete on private.pageforge_invites to service_role;
grant select on private.pageforge_events to service_role;

create function private.pageforge_check_draft_writes() returns trigger
language plpgsql security definer set search_path = '' as $$
declare flags private.pageforge_rollout;
begin
  select * into flags from private.pageforge_rollout where singleton for share;
  if flags.writes_enabled is not true or (flags.invited_only and not exists (
    select 1 from private.pageforge_invites where account_id = new.owner_id
  )) then raise exception 'PageForge draft writes are paused' using errcode = 'PFG02'; end if;
  return new;
end;
$$;
revoke all on function private.pageforge_check_draft_writes() from public, anon, authenticated;

create trigger pageforge_site_write_gate before insert or update of settings, archived_at on public.sites
  for each row execute function private.pageforge_check_draft_writes();
create trigger pageforge_page_write_gate before insert or update on public.site_pages
  for each row execute function private.pageforge_check_draft_writes();
create trigger pageforge_asset_write_gate before insert or update on private.pageforge_assets
  for each row execute function private.pageforge_check_draft_writes();

create function private.pageforge_record_release_change() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  flags private.pageforge_rollout;
  event_name text;
begin
  if new.active_release_id is not distinct from old.active_release_id then return new; end if;
  if new.active_release_id is not null then
    select * into flags from private.pageforge_rollout where singleton for share;
    if flags.publishing_enabled is not true or (flags.invited_only and not exists (
      select 1 from private.pageforge_invites where account_id = new.owner_id
    )) then raise exception 'PageForge publishing is paused' using errcode = 'PFG02'; end if;
    if exists (select 1 from private.pageforge_releases where id = new.active_release_id and generation < new.release_epoch) then
      event_name := 'restore';
    elsif exists (select 1 from private.pageforge_events where site_id = new.id and action in ('publish','repeat_publish')) then
      event_name := 'repeat_publish';
    else
      event_name := 'publish';
    end if;
  else
    event_name := 'withdraw';
  end if;
  insert into private.pageforge_events (site_id, release_id, action)
    values (new.id, coalesce(new.active_release_id, old.active_release_id), event_name);
  return new;
end;
$$;
revoke all on function private.pageforge_record_release_change() from public, anon, authenticated;
create trigger pageforge_release_events before update of active_release_id on public.sites
  for each row execute function private.pageforge_record_release_change();

create function private.pageforge_record_draft_save() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into private.pageforge_events (site_id, action) values (new.site_id, 'draft');
  return new;
end;
$$;
revoke all on function private.pageforge_record_draft_save() from public, anon, authenticated;
create trigger pageforge_draft_events after insert on public.site_page_revisions
  for each row execute function private.pageforge_record_draft_save();

grant usage on schema private to service_role;

create table private.pageforge_reports (
  site_id uuid not null references public.sites(id) on delete cascade,
  release_id uuid not null references private.pageforge_releases(id) on delete cascade,
  reason text not null check (reason in ('abuse', 'copyright', 'broken')),
  reported_on date not null default current_date,
  received_at timestamptz not null default now(),
  primary key (site_id, release_id, reason, reported_on)
);
revoke all on private.pageforge_reports from public, anon, authenticated;
grant select on private.pageforge_reports to service_role;

create function public.pageforge_report_release(target_handle text, report_reason text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  insert into private.pageforge_reports(site_id, release_id, reason)
    select site.id, site.active_release_id, report_reason from public.sites site
    where site.handle = target_handle and site.archived_at is null and site.active_release_id is not null
  on conflict do nothing;
  return found or exists (select 1 from public.sites where handle = target_handle and active_release_id is not null and archived_at is null);
end;
$$;

create function public.pageforge_operator_withdraw(target_site uuid, expected_release uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  update public.sites
    set active_release_id = null, release_epoch = release_epoch + 1
    where id = target_site and active_release_id = expected_release;
  return found;
end;
$$;

revoke all on function public.pageforge_report_release(text, text),
  public.pageforge_operator_withdraw(uuid, uuid) from public, anon, authenticated, service_role;
grant execute on function public.pageforge_report_release(text, text) to anon, authenticated;
grant execute on function public.pageforge_operator_withdraw(uuid, uuid) to service_role;

-- Aggregate conversions by day. Billing data and account identifiers stay out of operational events.
create table private.pageforge_daily_conversions (
  day date primary key default current_date,
  conversions bigint not null default 1
);
revoke all on private.pageforge_daily_conversions from public, anon, authenticated;
grant select on private.pageforge_daily_conversions to service_role;

create function private.pageforge_record_conversion() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.plan <> 'pro' or new.status not in ('active','trialing') or new.period_end <= now() then return new; end if;
  if tg_op = 'UPDATE' then
    if old.plan = 'pro' and old.status in ('active','trialing') and old.period_end > now() then return new; end if;
  end if;
  if exists (select 1 from public.sites where owner_id = new.account_id and archived_at is null) then
    insert into private.pageforge_daily_conversions default values
      on conflict (day) do update set conversions = pageforge_daily_conversions.conversions + 1;
  end if;
  return new;
end;
$$;
revoke all on function private.pageforge_record_conversion() from public, anon, authenticated;
create trigger pageforge_conversion_events after insert or update on public.billing_entitlements
  for each row execute function private.pageforge_record_conversion();
