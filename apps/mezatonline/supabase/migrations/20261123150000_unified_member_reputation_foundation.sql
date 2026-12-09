-- MT-041 / MT-051 foundation only.
-- Do not apply to hosted Supabase until the earlier marketplace migrations have been
-- applied and verified in order. Preserve auction_stores, catalog_items, bids and orders.
-- No review submission or auction auto-approval is enabled by this migration.

-- One default personal storefront per authenticated account, independent of the
-- legacy multi-store verified-seller domain. Existing accounts stay PRIVATE by
-- default so historical profile preferences cannot be exposed by the migration.
create table public.personal_stores (
  user_id uuid primary key references auth.users (id) on delete cascade,
  layout text not null default 'classic' check (layout in ('classic', 'grid')),
  accent text not null default 'indigo' check (accent in ('indigo', 'teal', 'amber')),
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.personal_stores enable row level security;
revoke all on public.personal_stores from public, anon, authenticated;
grant select, update (layout, accent, is_public) on public.personal_stores to authenticated;

create policy "Members read own personal store"
  on public.personal_stores for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Members edit own personal store"
  on public.personal_stores for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Account provisioning is server-side and idempotent. A member chooses a unique
-- username and explicitly publishes their store via the owner-only edit flow
-- before it becomes publicly addressable.
create function public.provision_member_profile()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (user_id) values (new.id)
    on conflict (user_id) do nothing;
  insert into public.personal_stores (user_id) values (new.id)
    on conflict (user_id) do nothing;
  return new;
end;
$$;
revoke all on function public.provision_member_profile() from public, anon, authenticated;

create trigger provision_mezatonline_member
  after insert on auth.users
  for each row execute function public.provision_member_profile();

-- Backfill without modifying existing names, store IDs, catalog ownership or
-- legacy seller-application records.
insert into public.profiles (user_id)
select account.id from auth.users as account
on conflict (user_id) do nothing;

insert into public.personal_stores (user_id)
select account.id from auth.users as account
on conflict (user_id) do nothing;

-- The only anonymous/readable profile projection is this tightly whitelisted
-- RPC. Base profiles remain owner-only. Private purchase history never leaks.
create function public.read_public_member_store(target_username text)
returns jsonb language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'username', profile.username,
    'avatarUrl', profile.avatar_url,
    'bio', profile.bio,
    'layout', store.layout,
    'accent', store.accent
  )
  from public.profiles as profile
  join public.personal_stores as store on store.user_id = profile.user_id
  where profile.username = lower(target_username)
    and profile.username is not null
    and store.is_public
    and target_username ~ '^[a-zA-Z0-9_]{3,30}$';
$$;
revoke all on function public.read_public_member_store(text) from public, anon, authenticated;
grant execute on function public.read_public_member_store(text) to anon, authenticated;

-- Versioned verification criteria, private and write-protected from browsers.
-- Keep policy records immutable. Future policy changes insert a new version.
create table auction_private.seller_verification_policies (
  version integer primary key check (version > 0),
  min_completed_sales integer not null check (min_completed_sales >= 1),
  min_average_stars numeric(4, 3) not null check (min_average_stars between 1 and 5),
  min_eligible_reviews integer not null check (min_eligible_reviews >= 1),
  created_at timestamptz not null default now()
);

insert into auction_private.seller_verification_policies (
  version, min_completed_sales, min_average_stars, min_eligible_reviews
) values (1, 20, 4.5, 10);

-- Internal derived state. Values cannot be set by members, including via RLS.
-- Do not mark verified until real completed-order and review pipelines exist.
create table auction_private.seller_reputation (
  user_id uuid primary key references auth.users (id) on delete cascade,
  eligible_completed_sales integer not null default 0 check (eligible_completed_sales >= 0),
  eligible_reviews integer not null default 0 check (eligible_reviews >= 0),
  eligible_star_sum integer not null default 0 check (eligible_star_sum >= 0),
  verified boolean not null default false,
  risk_hold boolean not null default false,
  policy_version integer not null references auction_private.seller_verification_policies (version),
  evaluated_at timestamptz,
  constraint seller_reputation_rating_totals check (
    eligible_reviews <= eligible_completed_sales
    and (eligible_reviews = 0 and eligible_star_sum = 0
      or eligible_reviews > 0 and eligible_star_sum between eligible_reviews and eligible_reviews * 5)
  )
);

create table auction_private.seller_reputation_decisions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete restrict,
  previous_verified boolean not null,
  new_verified boolean not null,
  policy_version integer not null references auction_private.seller_verification_policies (version),
  inputs jsonb not null,
  trigger_event text not null check (
    trigger_event in ('sale_completed', 'review_changed', 'sale_reversed',
                      'trust_hold', 'reconciliation', 'admin_override')
  ),
  reason text not null,
  created_at timestamptz not null default now()
);

alter table auction_private.seller_verification_policies enable row level security;
alter table auction_private.seller_reputation enable row level security;
alter table auction_private.seller_reputation_decisions enable row level security;
revoke all on auction_private.seller_verification_policies,
              auction_private.seller_reputation,
              auction_private.seller_reputation_decisions
  from public, anon, authenticated;

comment on table auction_private.seller_reputation is
  'Server-maintained reputation cache. Inert until settled-order-backed review workflows (MT-050/051) are implemented. Never trust client-derived badge flags.';

comment on table public.personal_stores is
  'Canonical one-per-member personal storefront. Legacy auction_stores remain for safe migration and backward compatibility.';
