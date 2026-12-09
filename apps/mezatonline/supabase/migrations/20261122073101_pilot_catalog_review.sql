alter table public.catalog_items
  add column status text not null default 'draft'
    check (status in ('draft', 'pending_review', 'changes_requested', 'approved', 'rejected')),
  add column review_revision integer not null default 0;

create index catalog_items_pending_review on public.catalog_items (created_at, id)
  where status = 'pending_review';

create table public.catalog_item_reviews (
  id bigint generated always as identity primary key,
  item_id uuid not null references public.catalog_items (id) on delete cascade,
  actor_id uuid not null,
  previous_status text not null,
  status text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

create index catalog_item_reviews_item on public.catalog_item_reviews (item_id, id desc);
alter table public.catalog_item_reviews enable row level security;
revoke all on public.catalog_item_reviews from public, anon, authenticated;
grant select (id, item_id, previous_status, status, note, created_at)
  on public.catalog_item_reviews to authenticated;

create or replace function public.has_pilot_scope(required_scope text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from auth.users as account
    where account.id = (select auth.uid())
      and account.email_confirmed_at is not null
      and case required_scope
        when 'review_sellers' then account.raw_app_meta_data ->> 'mezatonline_role' in ('admin', 'moderator')
        when 'review_catalog' then account.raw_app_meta_data ->> 'mezatonline_role' in ('admin', 'moderator')
        when 'manage_roles' then account.raw_app_meta_data ->> 'mezatonline_role' = 'admin'
        else false
      end
  );
$$;

create policy "Read catalog review queue" on public.catalog_items
  for select to authenticated using (
    status = 'pending_review'
    and seller_id <> (select auth.uid())
    and (select public.has_pilot_scope('review_catalog'))
  );

create policy "Read own catalog review history" on public.catalog_item_reviews
  for select to authenticated using (exists (
    select 1 from public.catalog_items as item
    where item.id = catalog_item_reviews.item_id and item.seller_id = (select auth.uid())
  ));

drop policy "Create or edit verified seller drafts" on public.catalog_items;

create policy "Create verified seller drafts" on public.catalog_items
  for insert to authenticated with check (
    seller_id = (select auth.uid()) and status = 'draft' and exists (
      select 1 from public.seller_applications as application
      where application.applicant_id = catalog_items.seller_id and application.status = 'verified'
    )
  );

create policy "Edit own draft or requested changes" on public.catalog_items
  for update to authenticated using (
    seller_id = (select auth.uid()) and status in ('draft', 'changes_requested') and exists (
      select 1 from public.seller_applications as application
      where application.applicant_id = catalog_items.seller_id and application.status = 'verified'
    )
  );

create function public.transition_catalog_item(
  item_id uuid, next_status text, review_note text default '', expected_revision integer default null
)
returns boolean
language sql
security definer
set search_path = ''
as $$
  with eligible as (
    select item.id, item.status
    from public.catalog_items as item
    where item.id = item_id
      and char_length(btrim(coalesce(review_note, ''))) <= 1000
      and (
        (
          next_status = 'pending_review'
          and item.status in ('draft', 'changes_requested')
          and item.seller_id = (select auth.uid())
          and btrim(coalesce(review_note, '')) = ''
          and exists (
            select 1 from public.seller_applications as application
            where application.applicant_id = item.seller_id and application.status = 'verified'
          )
        ) or (
          next_status in ('approved', 'changes_requested', 'rejected')
          and item.status = 'pending_review'
          and item.review_revision = expected_revision
          and item.seller_id <> (select auth.uid())
          and (select public.has_pilot_scope('review_catalog'))
        )
      )
    for update
  ), changed as (
    update public.catalog_items as item
    set status = next_status,
        review_revision = item.review_revision + case when next_status = 'pending_review' then 1 else 0 end
    from eligible where item.id = eligible.id
    returning item.id, eligible.status as previous_status
  ), audited as (
    insert into public.catalog_item_reviews (item_id, actor_id, previous_status, status, note)
    select id, (select auth.uid()), previous_status, next_status, btrim(coalesce(review_note, ''))
    from changed returning id
  )
  select exists (select 1 from audited);
$$;

revoke all on function public.transition_catalog_item(uuid, text, text, integer) from public, anon, authenticated;
grant execute on function public.transition_catalog_item(uuid, text, text, integer) to authenticated;

drop policy "Manage images for own verified seller drafts" on storage.objects;

create function public.can_read_catalog_image(object_name text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select cardinality(storage.foldername(object_name)) = 2 and exists (
    select 1 from public.catalog_items as item
    where item.id = case when (storage.foldername(object_name))[2] ~
      '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$'
      then ((storage.foldername(object_name))[2])::uuid end
      and item.seller_id::text = (storage.foldername(object_name))[1]
      and (
        (item.seller_id = (select auth.uid()) and exists (
          select 1 from public.seller_applications as application
          where application.applicant_id = item.seller_id and application.status = 'verified'
        )) or (
          item.status = 'pending_review'
          and item.seller_id <> (select auth.uid())
          and (select public.has_pilot_scope('review_catalog'))
        )
      )
  );
$$;

create function public.can_write_catalog_image(object_name text)
returns boolean
language sql
volatile
security definer
set search_path = ''
as $$
  select cardinality(storage.foldername(object_name)) = 2 and exists (
    select 1 from public.catalog_items as item
    where item.id = case when (storage.foldername(object_name))[2] ~
      '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$'
      then ((storage.foldername(object_name))[2])::uuid end
      and item.seller_id::text = (storage.foldername(object_name))[1]
      and item.seller_id = (select auth.uid())
      and item.status in ('draft', 'changes_requested')
      and exists (
          select 1 from public.seller_applications as application
          where application.applicant_id = item.seller_id and application.status = 'verified'
        )
    for share of item
  );
$$;

revoke all on function public.can_read_catalog_image(text) from public, anon, authenticated;
revoke all on function public.can_write_catalog_image(text) from public, anon, authenticated;
grant execute on function public.can_read_catalog_image(text) to authenticated;
grant execute on function public.can_write_catalog_image(text) to authenticated;

create policy "Read owned or queued catalog images" on storage.objects
  for select to authenticated using (
    bucket_id = 'catalog-draft-images' and public.can_read_catalog_image(name)
  );

create policy "Upload images to editable catalog items" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'catalog-draft-images' and public.can_write_catalog_image(name)
  );

create policy "Remove images from editable catalog items" on storage.objects
  for delete to authenticated using (
    bucket_id = 'catalog-draft-images' and public.can_write_catalog_image(name)
  );
