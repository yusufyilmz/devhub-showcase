alter table auction_private.auctions add column extension_base_ends_at timestamptz;

comment on column auction_private.auctions.extension_base_ends_at is
  'Deadline immediately before the first late-bid extension. The cap is ten minutes past this deadline.';

create or replace function auction_private.place_offer(
  target uuid, offer_kind text, amount bigint, request_key uuid
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  lot auction_private.auctions%rowtype;
  previous auction_private.offer_requests%rowtype;
  top_amount bigint;
  bid_id uuid;
  accepted_at timestamptz;
  extension_base timestamptz;
  extended_until timestamptz;
  result jsonb;
begin
  if actor is null or not exists (
    select 1 from auth.users where id = actor and email_confirmed_at is not null
  ) then
    raise exception 'verified_account_required';
  end if;

  if not exists (
    select 1 from auth.users u where u.id = actor
      and u.raw_app_meta_data @> '{"mezatonline_pilot": true}'::jsonb
  ) then
    raise exception 'pilot_membership_required';
  end if;

  if offer_kind is null or offer_kind not in ('bid', 'buy_now')
      or amount is null or amount not between 1 and 999999999999 or request_key is null then
    raise exception 'invalid_offer';
  end if;

  select * into lot from auction_private.auctions a where a.id = target and a.published for update;
  if not found then raise exception 'auction_missing'; end if;
  if lot.seller_id = actor then raise exception 'seller_cannot_bid'; end if;

  select * into previous from auction_private.offer_requests r
    where r.auction_id = target and r.buyer_id = actor and r.request_id = request_key;
  if found then
    if previous.kind <> offer_kind or previous.amount_kurus <> amount then
      raise exception 'request_conflict';
    end if;
    return previous.result;
  end if;

  accepted_at := clock_timestamp();
  if lot.state <> 'pending' or accepted_at < lot.starts_at or accepted_at >= lot.ends_at then
    raise exception 'auction_not_open';
  end if;

  select max(b.amount_kurus) into top_amount from auction_private.bids b where b.auction_id = target;
  if offer_kind = 'buy_now' then
    if lot.buy_now_kurus is null or top_amount is not null or amount <> lot.buy_now_kurus then
      raise exception 'buy_now_unavailable';
    end if;

    insert into auction_private.orders values (target, actor, amount, 'buy_now', accepted_at);
    update auction_private.auctions set state = 'sold', closed_at = accepted_at where id = target;
    insert into auction_private.outbox (auction_id, event_type, event_key, created_at)
      values (target, 'auction_closed', target, accepted_at);
  else
    if amount < coalesce(top_amount + lot.increment_kurus, lot.opening_kurus) then
      raise exception 'bid_too_low';
    end if;

    insert into auction_private.bids (auction_id, buyer_id, amount_kurus, placed_at)
      values (target, actor, amount, accepted_at) returning id into bid_id;

    -- Use the same winning row lock and server timestamp that accepted the bid.
    if accepted_at >= lot.ends_at - interval '2 minutes' then
      extension_base := coalesce(lot.extension_base_ends_at, lot.ends_at);
      extended_until := least(
        accepted_at + interval '2 minutes',
        extension_base + interval '10 minutes'
      );
      if extended_until > lot.ends_at then
        update auction_private.auctions
        set ends_at = extended_until, extension_base_ends_at = extension_base
        where id = target;
      end if;
    end if;

    insert into auction_private.outbox (auction_id, event_type, event_key, created_at)
      values (target, 'bid_placed', bid_id, accepted_at);
  end if;

  result := jsonb_build_object('kind', offer_kind, 'amountKurus', amount, 'acceptedAt', accepted_at);
  insert into auction_private.offer_requests values (target, actor, request_key, offer_kind, amount, result);
  return result;
end;
$$;
