-- Public handles share one reserved top-level namespace. The list matches
-- packages/lib/src/schemas/profile/username.ts; a test keeps them in step.
-- Preflight: fail loudly if existing rows already use a reserved name, rather than
-- silently breaking a live site or portfolio.

do $$
declare
  reserved text[] := array[
    'account','admin','api','auth','cv','en','edit','fonts','login','logout',
    'new','p','portfolios','reviews','s','settings','studio','tr','www'
  ];
  clash text;
begin
  select username into clash
  from public.portfolio_profiles
  where username = any(reserved)
  limit 1;
  if clash is not null then
    raise exception 'Portfolio username % is reserved; rename it before this migration', clash
      using errcode = '23514';
  end if;

  select handle into clash
  from public.sites
  where handle = any(reserved)
  limit 1;
  if clash is not null then
    raise exception 'Site handle % is reserved; rename it before this migration', clash
      using errcode = '23514';
  end if;
end $$;

alter table public.portfolio_profiles drop constraint if exists portfolio_profiles_username_format;
alter table public.portfolio_profiles add constraint portfolio_profiles_username_format check (
  length(username) between 3 and 50
  and username ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
  and username not in (
    'account','admin','api','auth','cv','en','edit','fonts','login','logout',
    'new','p','portfolios','reviews','s','settings','studio','tr','www'
  )
);

alter table public.sites drop constraint if exists sites_handle_reserved;
alter table public.sites add constraint sites_handle_reserved check (
  handle not in (
    'account','admin','api','auth','cv','en','edit','fonts','login','logout',
    'new','p','portfolios','reviews','s','settings','studio','tr','www'
  )
);
