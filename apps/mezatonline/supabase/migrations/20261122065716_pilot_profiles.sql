create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  username text unique constraint profiles_username_format check (username ~ '^[a-z0-9_]{3,30}$'),
  avatar_url text check (char_length(avatar_url) <= 500 and avatar_url ~ '^https://[^[:space:]]+$'),
  bio text check (char_length(bio) <= 500),
  city text check (char_length(city) <= 80),
  show_followed_collections boolean not null default false,
  show_purchases boolean not null default false
);

alter table public.profiles enable row level security;

revoke all on table public.profiles from public, anon, authenticated;
grant select, insert, update on table public.profiles to authenticated;

create policy "Read own profile" on public.profiles
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "Create own profile" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "Update own profile" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
