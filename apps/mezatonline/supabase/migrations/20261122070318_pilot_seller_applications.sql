create table public.seller_applications (
  applicant_id uuid primary key references auth.users (id) on delete cascade,
  seller_type text not null check (seller_type in ('individual', 'business')),
  display_name text not null check (char_length(btrim(display_name)) between 1 and 120),
  business_name text check (char_length(btrim(business_name)) between 1 and 160),
  city text not null check (char_length(btrim(city)) between 1 and 80),
  status text not null default 'pending' check (status in ('pending', 'verified', 'rejected')),
  submitted_at timestamptz not null default now(),
  constraint seller_applications_business_name check ((seller_type = 'business') = (business_name is not null))
);

alter table public.seller_applications enable row level security;
revoke all on table public.seller_applications from public, anon, authenticated;
grant select on table public.seller_applications to authenticated;
grant insert (applicant_id, seller_type, display_name, business_name, city)
  on table public.seller_applications to authenticated;

create policy "Read own seller application" on public.seller_applications
  for select to authenticated using ((select auth.uid()) = applicant_id);

create policy "Submit own seller application" on public.seller_applications
  for insert to authenticated with check ((select auth.uid()) = applicant_id);
