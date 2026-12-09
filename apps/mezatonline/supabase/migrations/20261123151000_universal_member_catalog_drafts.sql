-- Member inventory uses the existing owned catalog records and review history.
create function auction_private.is_confirmed_member()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from auth.users
    where id = (select auth.uid()) and email_confirmed_at is not null
  );
$$;
revoke all on function auction_private.is_confirmed_member() from public, anon, authenticated;
grant execute on function auction_private.is_confirmed_member() to authenticated;

drop policy "Create verified seller drafts" on public.catalog_items;
create policy "Create own member drafts" on public.catalog_items
  for insert to authenticated with check (
    seller_id = (select auth.uid()) and status = 'draft'
    and (select auction_private.is_confirmed_member())
  );

alter policy "Edit own draft or requested changes" on public.catalog_items
  using (
    seller_id = (select auth.uid()) and status in ('draft', 'changes_requested')
    and (select auction_private.is_confirmed_member())
  );

create or replace function public.transition_catalog_item(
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
          and (select auction_private.is_confirmed_member())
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

create or replace function public.can_read_catalog_image(object_name text)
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
        (item.seller_id = (select auth.uid()) and (select auction_private.is_confirmed_member())) or (
          item.status = 'pending_review'
          and item.seller_id <> (select auth.uid())
          and (select public.has_pilot_scope('review_catalog'))
        )
      )
  );
$$;

create or replace function public.can_write_catalog_image(object_name text)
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
      and (select auction_private.is_confirmed_member())
    for share of item
  );
$$;
