-- Project the same approved classification and verified seller name as catalog discovery.
create or replace function auction_private.read_lot(lot_slug text) returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'id', a.id, 'title', a.title, 'description', a.description,
    'startsAt', a.starts_at, 'endsAt', a.ends_at, 'serverTime', statement_timestamp(),
    'openingKurus', a.opening_kurus, 'incrementKurus', a.increment_kurus,
    'topKurus', board.top_kurus,
    'minimumKurus', coalesce(board.top_kurus + a.increment_kurus, a.opening_kurus),
    'buyNowKurus', case when a.state = 'pending' and board.top_kurus is null then a.buy_now_kurus end,
    'bidCount', (select count(*) from auction_private.bids b where b.auction_id = a.id),
    'bids', board.bids,
    'state', case
      when a.state <> 'pending' then a.state
      when statement_timestamp() < a.starts_at then 'scheduled'
      when statement_timestamp() >= a.ends_at then 'closing'
      else 'open'
    end,
    'closeReason', o.reason,
    'saleKurus', o.amount_kurus,
    'listing', case when seller.applicant_id is not null then
      jsonb_build_object('category', item.category, 'sellerName', seller.display_name)
    end
  ) || case
    when o.buyer_id = auth.uid()
      then jsonb_build_object('order', jsonb_build_object('amountKurus', o.amount_kurus, 'reason', o.reason))
    else '{}'::jsonb
  end
  from auction_private.auctions a
  cross join lateral (
    select max(history.amount_kurus) as top_kurus,
      coalesce(jsonb_agg(jsonb_build_object('amountKurus', history.amount_kurus, 'placedAt', history.placed_at)
        order by history.amount_kurus desc), '[]'::jsonb) as bids
    from (
      select b.amount_kurus, b.placed_at from auction_private.bids b
      where b.auction_id = a.id order by b.amount_kurus desc limit 20
    ) history
  ) board
  left join auction_private.orders o on o.auction_id = a.id
  left join public.catalog_items item on item.id = a.catalog_item_id
    and item.seller_id = a.seller_id and item.status = 'approved'
  left join public.seller_applications seller on seller.applicant_id = item.seller_id
    and seller.status = 'verified'
  where a.slug = lot_slug and a.published;
$$;
