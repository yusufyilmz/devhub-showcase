-- MT-000: additive marketplace foundation; legacy pilot lots and drafts stay valid.
-- MVP seller ownership is one verified applicant account; team membership is deferred.
create table public.auction_stores (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.seller_applications (applicant_id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 3 and 60),
  display_name text not null check (char_length(btrim(display_name)) between 1 and 120),
  state text not null default 'draft' check (state in ('draft', 'published', 'unpublished')),
  draft_presentation jsonb not null default '{"layout":"classic","accent":"indigo"}'::jsonb,
  published_presentation jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint auction_stores_presentation_valid check (
    jsonb_typeof(draft_presentation) = 'object'
    and (draft_presentation ->> 'layout') in ('classic', 'grid')
    and (draft_presentation ->> 'accent') in ('indigo', 'teal', 'amber')
    and draft_presentation = jsonb_build_object(
      'layout', draft_presentation ->> 'layout', 'accent', draft_presentation ->> 'accent'
    )
  ),
  constraint auction_stores_published_settings check (
    state <> 'published' or published_presentation is not null
  ),
  unique (id, seller_id)
);

create index auction_stores_seller on public.auction_stores (seller_id, created_at desc);
create index auction_stores_published on public.auction_stores (slug) where state = 'published';
alter table public.auction_stores enable row level security;
revoke all on public.auction_stores from public, anon, authenticated;
grant select, insert (id, seller_id, slug, display_name, draft_presentation),
  update (display_name, draft_presentation) on public.auction_stores to authenticated;

create policy "Store owners read their own drafts" on public.auction_stores
  for select to authenticated using (seller_id = (select auth.uid()));

create policy "Verified sellers create stores" on public.auction_stores
  for insert to authenticated with check (
    seller_id = (select auth.uid()) and state = 'draft'
    and exists (
      select 1 from public.seller_applications as application
      where application.applicant_id = seller_id and application.status = 'verified'
    )
  );

create policy "Owners edit their stores" on public.auction_stores
  for update to authenticated
  using (seller_id = (select auth.uid()))
  with check (seller_id = (select auth.uid()));

-- Publication snapshots the draft. Non-owners cannot publish, unpublish, or modify it.
create function public.set_auction_store_published(store_id uuid, should_publish boolean)
returns boolean language plpgsql security definer set search_path = ''
as $$
begin
  update public.auction_stores as store
  set state = case when should_publish then 'published' else 'unpublished' end,
      published_presentation = case
        when should_publish then store.draft_presentation else store.published_presentation end,
      updated_at = now()
  where store.id = store_id and store.seller_id = (select auth.uid())
    and exists (
      select 1 from public.seller_applications as application
      where application.applicant_id = store.seller_id and application.status = 'verified'
    );
  return found;
end;
$$;
revoke all on function public.set_auction_store_published(uuid, boolean) from public, anon, authenticated;
grant execute on function public.set_auction_store_published(uuid, boolean) to authenticated;

-- SECURITY DEFINER is deliberately used only for this explicit public projection.
-- The base store table stays owner-only, including unpublished draft presentation.
create view public.public_auction_stores with (security_barrier = true) as
select store.id, store.slug, store.display_name, store.published_presentation
from public.auction_stores as store
join public.seller_applications as application on application.applicant_id = store.seller_id
where store.state = 'published' and application.status = 'verified';
revoke all on public.public_auction_stores from public;
grant select on public.public_auction_stores to anon, authenticated;

create function public.is_public_auction_store(store_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.auction_stores as store
    join public.seller_applications as application on application.applicant_id = store.seller_id
    where store.id = store_id and store.state = 'published' and application.status = 'verified'
  );
$$;
revoke all on function public.is_public_auction_store(uuid) from public, anon, authenticated;
grant execute on function public.is_public_auction_store(uuid) to anon, authenticated;

-- Nullable until legacy catalog drafts are assigned a store.
alter table public.catalog_items
  add column store_id uuid,
  add constraint catalog_items_owner_store
    foreign key (store_id, seller_id) references public.auction_stores (id, seller_id)
    on delete restrict;
create index catalog_items_store_approved on public.catalog_items (store_id, created_at desc)
  where status = 'approved';
grant select (id, store_id, title, description, category, status, created_at) on public.catalog_items to anon;
grant insert (store_id), update (store_id) on public.catalog_items to authenticated;

create policy "Public reads approved listings in published verified stores"
  on public.catalog_items for select to anon, authenticated
  using (status = 'approved' and store_id is not null and public.is_public_auction_store(store_id));

-- Catalog editing is still restricted to the verified owner by the existing policies.
-- The composite foreign key enforces that a listing cannot belong to another seller's store.

create table public.account_preferences (
  user_id uuid primary key references auth.users (id) on delete cascade,
  locale text not null default 'en' check (locale in ('en', 'tr')),
  appearance text not null default 'system' check (appearance in ('system', 'light', 'dark')),
  palette text not null default 'default' check (palette in ('default', 'indigo', 'teal')),
  profile_visibility text not null default 'private'
    check (profile_visibility in ('private', 'public')),
  updated_at timestamptz not null default now()
);
alter table public.account_preferences enable row level security;
revoke all on public.account_preferences from public, anon, authenticated;
grant select, insert (user_id, locale, appearance, palette, profile_visibility),
  update (user_id, locale, appearance, palette, profile_visibility) on public.account_preferences to authenticated;
create policy "Read own account preferences" on public.account_preferences
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Create own account preferences" on public.account_preferences
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Update own account preferences" on public.account_preferences
  for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
