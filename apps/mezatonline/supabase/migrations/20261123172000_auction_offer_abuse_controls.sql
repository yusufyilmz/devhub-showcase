create table auction_private.offer_rate_windows (
  actor_id uuid primary key references auth.users (id) on delete cascade,
  window_started_at timestamptz not null,
  -- 31 marks the first rejection in a window. Subsequent rejections leave it unchanged.
  attempt_count integer not null check (attempt_count between 1 and 31)
);

create table auction_private.offer_audit_events (
  id bigint generated always as identity primary key,
  occurred_at timestamptz not null default clock_timestamp(),
  actor_id uuid not null,
  auction_id uuid,
  request_id uuid,
  offer_kind text check (offer_kind in ('bid', 'buy_now')),
  outcome text not null check (outcome in (
    'accepted', 'rate_limited', 'invalid_offer', 'auction_missing', 'seller_cannot_bid',
    'request_conflict', 'auction_not_open', 'buy_now_unavailable', 'bid_too_low'
  ))
);

create index offer_audit_events_auction_time_idx
  on auction_private.offer_audit_events (auction_id, occurred_at desc);
create index offer_audit_events_actor_time_idx
  on auction_private.offer_audit_events (actor_id, occurred_at desc);

alter table auction_private.offer_rate_windows enable row level security;
alter table auction_private.offer_audit_events enable row level security;
revoke all on auction_private.offer_rate_windows, auction_private.offer_audit_events
  from public, anon, authenticated, service_role;

-- Keep the existing offer engine, including its seller check and auction row lock.
alter function auction_private.place_offer(uuid, text, bigint, uuid) rename to execute_offer;
revoke execute on function auction_private.execute_offer(uuid, text, bigint, uuid)
  from public, anon, authenticated, service_role;

create function auction_private.place_offer(
  target uuid, offer_kind text, amount bigint, request_key uuid
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  pilot_member boolean;
  attempt integer;
  previously_accepted boolean;
  outcome_code text := 'accepted';
  result jsonb;
begin
  select coalesce(u.raw_app_meta_data @> '{"mezatonline_pilot": true}'::jsonb, false)
    into pilot_member from auth.users u where u.id = actor and u.email_confirmed_at is not null;
  if not found then raise exception 'verified_account_required'; end if;
  if not pilot_member then raise exception 'pilot_membership_required'; end if;

  -- One counter per account across lots, offer kinds and app instances. The upsert
  -- holds the account row lock through the offer, including idempotency checks.
  insert into auction_private.offer_rate_windows as rate (actor_id, window_started_at, attempt_count)
    values (actor, statement_timestamp(), 1)
  on conflict (actor_id) do update
    set window_started_at = case
          when excluded.window_started_at >= rate.window_started_at + interval '60 seconds'
          then excluded.window_started_at else rate.window_started_at end,
        attempt_count = case
          when excluded.window_started_at >= rate.window_started_at + interval '60 seconds'
          then 1 else rate.attempt_count + 1 end
    where rate.attempt_count < 31
      or excluded.window_started_at >= rate.window_started_at + interval '60 seconds'
  returning attempt_count into attempt;

  if not found then
    return jsonb_build_object('errorCode', 'rate_limited');
  end if;

  if attempt = 31 then
    outcome_code := 'rate_limited';
  else
    select exists (
      select 1 from auction_private.offer_requests r
      where r.auction_id = target and r.buyer_id = actor and r.request_id = request_key
    ) into previously_accepted;

    begin
      result := auction_private.execute_offer(target, offer_kind, amount, request_key);
      if previously_accepted then return result; end if;
    exception when raise_exception then
      if sqlerrm not in (
        'invalid_offer', 'auction_missing', 'seller_cannot_bid', 'request_conflict',
        'auction_not_open', 'buy_now_unavailable', 'bid_too_low'
      ) then
        raise;
      end if;
      outcome_code := sqlerrm;
    end;
  end if;

  insert into auction_private.offer_audit_events (actor_id, auction_id, request_id, offer_kind, outcome)
    values (actor, target, request_key, case when offer_kind in ('bid', 'buy_now') then offer_kind end, outcome_code);

  -- Returning expected denials lets Postgres commit the counter and audit row.
  return coalesce(result, jsonb_build_object('errorCode', outcome_code));
end;
$$;

revoke execute on function auction_private.place_offer(uuid, text, bigint, uuid)
  from public, anon, authenticated, service_role;
grant execute on function auction_private.place_offer(uuid, text, bigint, uuid) to authenticated;

create or replace function public.place_auction_offer(
  target uuid, offer_kind text, amount bigint, request_key uuid
) returns jsonb
language sql set search_path = ''
as $$ select auction_private.place_offer(target, offer_kind, amount, request_key) $$;
