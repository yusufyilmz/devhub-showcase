-- Determine the previous leader before skipping a bidder who raises their own bid.
create or replace function public.list_pending_auction_mail()
returns table (
  event_type text,
  event_key text,
  slug text,
  title text,
  bidder_id uuid,
  previous_bidder_id uuid,
  winner_id uuid,
  sold boolean,
  recipient_id uuid,
  order_status text,
  delivery_key text
)
language sql
stable
security definer
set search_path = ''
as $$
  with candidates as (
    select event.event_type, event.event_key::text as event_key, lot.slug, lot.title,
      bid.buyer_id as bidder_id,
      (
        select earlier.buyer_id
        from auction_private.bids as earlier
        where earlier.auction_id = bid.auction_id
          and earlier.placed_at < bid.placed_at
        order by earlier.amount_kurus desc, earlier.placed_at desc
        limit 1
      ) as previous_bidder_id,
      purchase.buyer_id as winner_id,
      purchase.buyer_id is not null as sold,
      case
        when event.event_type = 'order_updated' then purchase.buyer_id
        else null
      end as recipient_id,
      case when event.event_type = 'order_updated' then purchase.status else null end as order_status
    from auction_private.outbox as event
    join auction_private.auctions as lot on lot.id = event.auction_id
    left join auction_private.bids as bid
      on event.event_type = 'bid_placed' and bid.id = event.event_key
    left join auction_private.orders as purchase on purchase.auction_id = event.auction_id
  )
  select candidates.event_type, candidates.event_key, candidates.slug, candidates.title,
    candidates.bidder_id, candidates.previous_bidder_id, candidates.winner_id, candidates.sold,
    candidates.recipient_id, candidates.order_status,
    case candidates.event_type
      when 'bid_placed' then 'outbid:' || candidates.event_key || ':' || candidates.previous_bidder_id::text
      when 'auction_closed' then 'auction_won:' || candidates.event_key || ':' || candidates.winner_id::text
      else 'order_updated:' || candidates.event_key || ':' || candidates.recipient_id::text
    end as delivery_key
  from candidates
  where case candidates.event_type
    when 'bid_placed' then candidates.previous_bidder_id is not null
      and candidates.previous_bidder_id is distinct from candidates.bidder_id
    when 'auction_closed' then candidates.sold and candidates.winner_id is not null
    else candidates.recipient_id is not null and candidates.order_status is not null
  end
  and not exists (
    select 1 from auction_private.mail_deliveries as delivery
    where delivery.delivery_key = case candidates.event_type
      when 'bid_placed' then 'outbid:' || candidates.event_key || ':' || candidates.previous_bidder_id::text
      when 'auction_closed' then 'auction_won:' || candidates.event_key || ':' || candidates.winner_id::text
      else 'order_updated:' || candidates.event_key || ':' || candidates.recipient_id::text
    end
    and delivery.status = 'sent'
  );
$$;
