create table public.catalog_items (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  description text not null default '' check (char_length(description) <= 3000),
  category text not null constraint catalog_items_category check (category in (
    'clocks-and-watches', 'decorative-arts', 'art-and-prints', 'collectibles',
    'historic-paper', 'coins-and-medals', 'cultural-property'
  )),
  created_at timestamptz not null default now()
);

create index catalog_items_seller on public.catalog_items (seller_id, created_at desc);
alter table public.catalog_items enable row level security;
revoke all on public.catalog_items from public, anon, authenticated;
grant select on public.catalog_items to authenticated;
grant insert (id, seller_id, title, description, category), update (title, description, category)
  on public.catalog_items to authenticated;

create policy "Read own catalog drafts" on public.catalog_items
  for select to authenticated using (seller_id = (select auth.uid()));

create policy "Create or edit verified seller drafts" on public.catalog_items
  for all to authenticated using (
    seller_id = (select auth.uid()) and exists (
      select 1 from public.seller_applications as application
      where application.applicant_id = catalog_items.seller_id and application.status = 'verified'
    )
  );

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('catalog-draft-images', 'catalog-draft-images', false, 3145728, array['image/jpeg', 'image/png', 'image/webp']);

create policy "Manage images for own verified seller drafts" on storage.objects
  for all to authenticated using (
    bucket_id = 'catalog-draft-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and array_length(storage.foldername(name), 1) = 2
    and exists (
      select 1 from public.catalog_items as item
      join public.seller_applications as application on application.applicant_id = item.seller_id
      where item.id::text = (storage.foldername(name))[2]
        and item.seller_id = (select auth.uid())
        and application.status = 'verified'
    )
  );
