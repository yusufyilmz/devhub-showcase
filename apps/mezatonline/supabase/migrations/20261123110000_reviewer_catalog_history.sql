create policy "Read history for catalog review queue"
  on public.catalog_item_reviews
  for select to authenticated
  using (
    (select public.has_pilot_scope('review_catalog'))
    and exists (
      select 1
      from public.catalog_items as item
      where item.id = catalog_item_reviews.item_id
        and item.status = 'pending_review'
        and item.seller_id <> (select auth.uid())
    )
  );
