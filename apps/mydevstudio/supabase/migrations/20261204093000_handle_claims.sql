-- One claim registry for public handles. Sites, portfolio usernames and retained
-- aliases all register here. The primary key on handle gives one winner under
-- concurrent claims; a second owner gets unique_violation (23505).

create table private.handle_claims (
  handle text primary key check (
    length(handle) between 3 and 50 and handle ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
    and handle not in (
      'account','admin','api','auth','cv','en','edit','fonts','login','logout',
      'new','p','portfolios','reviews','s','settings','studio','tr','www'
    )
  ),
  kind text not null check (kind in ('site', 'portfolio', 'alias')),
  owner_id uuid references auth.users(id) on delete cascade,
  target_id text not null,
  created_at timestamptz not null default now()
);
revoke all on private.handle_claims from public, anon, authenticated;

-- Preflight: stop on any name already claimed by two sources, listing them for review.
do $$
declare clash text;
begin
  select string_agg(handle, ', ') into clash from (
    select lower(handle) as handle from public.sites
    union all select lower(username) from public.portfolio_profiles
    union all select lower(username) from private.portfolio_username_aliases
  ) all_names group by handle having count(*) > 1;
  if clash is not null then
    raise exception 'Resolve these handle collisions before the claim registry: %', clash
      using errcode = '23505';
  end if;
end $$;

insert into private.handle_claims (handle, kind, owner_id, target_id)
select handle, 'site', owner_id, id::text from public.sites
union all
select username, 'portfolio', owner_id, id from public.portfolio_profiles;

insert into private.handle_claims (handle, kind, owner_id, target_id)
select a.username, 'alias', p.owner_id, a.profile_id
from private.portfolio_username_aliases a
join public.portfolio_profiles p on p.id = a.profile_id;

create or replace function private.claim_site_handle() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and old.handle <> new.handle then
    delete from private.handle_claims where kind = 'site' and target_id = old.id::text;
  end if;
  if exists (select 1 from private.handle_claims where handle = new.handle and kind = 'site' and target_id = new.id::text) then
    update private.handle_claims set owner_id = new.owner_id where handle = new.handle;
  else
    -- No ON CONFLICT: another owner's claim raises unique_violation (23505).
    insert into private.handle_claims (handle, kind, owner_id, target_id)
    values (new.handle, 'site', new.owner_id, new.id::text);
  end if;
  return new;
end $$;

create trigger sites_claim_handle after insert or update of handle, owner_id on public.sites
for each row execute function private.claim_site_handle();

create or replace function private.claim_portfolio_username() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and old.username <> new.username then
    delete from private.handle_claims where kind = 'portfolio' and target_id = old.id;
  end if;
  if exists (select 1 from private.handle_claims where handle = new.username and kind = 'portfolio' and target_id = new.id) then
    update private.handle_claims set owner_id = new.owner_id where handle = new.username;
  else
    insert into private.handle_claims (handle, kind, owner_id, target_id)
    values (new.username, 'portfolio', new.owner_id, new.id);
  end if;
  return new;
end $$;

create trigger portfolio_claim_username after insert or update of username, owner_id on public.portfolio_profiles
for each row execute function private.claim_portfolio_username();

create or replace function private.claim_portfolio_alias() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- Plain insert: any existing claim on this name raises unique_violation (23505).
  insert into private.handle_claims (handle, kind, owner_id, target_id)
  select new.username, 'alias', p.owner_id, new.profile_id
  from public.portfolio_profiles p where p.id = new.profile_id;
  return new;
end $$;

create trigger portfolio_alias_claim after insert on private.portfolio_username_aliases
for each row execute function private.claim_portfolio_alias();
