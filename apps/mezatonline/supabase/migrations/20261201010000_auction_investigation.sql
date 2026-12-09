-- Staff-only auction investigation notes. Findings do not change bids or orders.
create table auction_private.investigation_cases (
  case_id bigint generated always as identity primary key,
  auction_id uuid not null references auction_private.auctions (id) on delete cascade,
  reviewer_id uuid not null,
  finding text not null check (
    finding in ('no_issue', 'insufficient_evidence', 'policy_violation', 'escalated')
  ),
  reason text not null check (char_length(reason) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table auction_private.investigation_cases enable row level security;
revoke all on auction_private.investigation_cases from public, anon, authenticated, service_role;

create function public.read_auction_investigation(lot_slug text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  lot auction_private.auctions;
begin
  if lot_slug is null or not public.has_pilot_scope('review_catalog') then
    return null;
  end if;
  select * into lot from auction_private.auctions where slug = lot_slug;
  if lot.id is null then return null; end if;
  return jsonb_build_object(
    'slug', lot.slug,
    'state', lot.state,
    'startsAt', lot.starts_at,
    'endsAt', lot.ends_at,
    'signals', (
      select coalesce(jsonb_agg(distinct signal), '[]'::jsonb)
      from (
        select case outcome
          when 'seller_cannot_bid' then 'self_bid_denied'
          when 'rate_limited' then 'rate_limited'
        end as signal
        from auction_private.offer_audit_events
        where auction_id = lot.id and outcome in ('seller_cannot_bid', 'rate_limited')
      ) as signals
      where signal is not null
    ),
    'timeline', (
      select coalesce(jsonb_agg(row_to_json(entry) order by entry.at, entry.kind), '[]'::jsonb)
      from (
        select occurred_at as at, 'audit'::text as kind, outcome as detail
        from auction_private.offer_audit_events where auction_id = lot.id
        union all
        select placed_at, 'bid', amount_kurus::text
        from auction_private.bids where auction_id = lot.id
        union all
        select created_at, 'order', status || ':' || amount_kurus::text
        from auction_private.orders where auction_id = lot.id
        union all
        select created_at, 'outbox', event_type
        from auction_private.outbox where auction_id = lot.id
      ) as entry
    ),
    'cases', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'finding', finding, 'reason', reason, 'createdAt', created_at
      ) order by case_id), '[]'::jsonb)
      from auction_private.investigation_cases where auction_id = lot.id
    )
  );
end;
$$;

create function public.record_auction_investigation(lot_slug text, finding text, reason text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  lot uuid;
  clean_reason text := btrim(coalesce(reason, ''));
begin
  if actor is null or not public.has_pilot_scope('review_catalog')
    or finding not in ('no_issue', 'insufficient_evidence', 'policy_violation', 'escalated')
    or char_length(clean_reason) not between 1 and 1000 then
    return null;
  end if;
  select id into lot from auction_private.auctions where slug = lot_slug;
  if lot is null then return null; end if;
  insert into auction_private.investigation_cases (auction_id, reviewer_id, finding, reason)
  values (lot, actor, finding, clean_reason);
  return finding;
end;
$$;

revoke all on function public.read_auction_investigation(text),
  public.record_auction_investigation(text, text, text)
  from public, anon, authenticated, service_role;
grant execute on function public.read_auction_investigation(text),
  public.record_auction_investigation(text, text, text)
  to authenticated;
