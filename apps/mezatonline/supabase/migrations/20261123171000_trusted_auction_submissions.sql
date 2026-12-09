alter table auction_private.auction_submissions
  add column moderation_route text not null default 'manual'
    check (moderation_route in ('manual','flagged_review','trusted_auto'));

alter table auction_private.auction_submission_events
  add column authorization_snapshot jsonb;

-- Private screening outputs. Real payment/identity and item policy integrations
-- own these records. A missing, expired, or changed screening requires manual review.
create table auction_private.auction_seller_clearances (
  seller_id uuid primary key references auth.users(id) on delete cascade,
  evidence_ref text not null check (btrim(evidence_ref) <> ''),
  identity_cleared boolean not null,
  payout_cleared boolean not null,
  sanctions_cleared boolean not null,
  fraud_cleared boolean not null,
  expires_at timestamptz not null
);

create table auction_private.auction_item_clearances (
  item_id uuid primary key references public.catalog_items(id) on delete cascade,
  evidence_ref text not null check (btrim(evidence_ref) <> ''),
  screened_item jsonb not null check (jsonb_typeof(screened_item) = 'object'),
  listing_policy_cleared boolean not null,
  legal_cleared boolean not null,
  fraud_cleared boolean not null,
  expires_at timestamptz not null
);

alter table auction_private.auction_seller_clearances enable row level security;
alter table auction_private.auction_item_clearances enable row level security;
revoke all on auction_private.auction_seller_clearances,auction_private.auction_item_clearances
  from public, anon, authenticated, service_role;

create function auction_private.auction_item_screening_snapshot(item public.catalog_items)
returns jsonb language sql stable set search_path = ''
as $$
  select jsonb_build_object('item',to_jsonb(item),'photos',coalesce((
    select jsonb_agg(jsonb_build_array(object.name,object.created_at) order by object.name)
    from storage.objects as object
    where object.bucket_id = 'catalog-draft-images'
      and storage.foldername(object.name) = array[item.seller_id::text,item.id::text]
  ),'[]'::jsonb));
$$;
revoke all on function auction_private.auction_item_screening_snapshot(public.catalog_items)
  from public, anon, authenticated, service_role;

create function auction_private.trusted_auction_authorization(item public.catalog_items)
returns jsonb language plpgsql set search_path = ''
as $$
declare
  reputation auction_private.seller_reputation;
  seller_clearance auction_private.auction_seller_clearances;
  item_clearance auction_private.auction_item_clearances;
begin
  if item.category in ('historic-paper','coins-and-medals','cultural-property')
    or auction_private.auction_item_hold_reason(item.id) is not null then return null; end if;

  perform auction_private.seller_reputation_lock(item.seller_id);
  if not exists (
    select 1 from auction_private.seller_reputation where user_id = item.seller_id and verified
  ) then return null; end if;
  -- Evaluate under the same lock used by updates and revocations. No client can
  -- supply a badge, choose an authorization_snapshot route or attest to screening.
  reputation := auction_private.evaluate_seller_reputation(
    item.seller_id,'reconciliation','Auction submission eligibility');
  if reputation.verified is distinct from true then return null; end if;

  select * into seller_clearance from auction_private.auction_seller_clearances
    where seller_id = item.seller_id and expires_at > clock_timestamp()
      and identity_cleared and payout_cleared and sanctions_cleared and fraud_cleared for share;
  if not found then return null; end if;

  select * into item_clearance from auction_private.auction_item_clearances
    where item_id = item.id and expires_at > clock_timestamp()
      and listing_policy_cleared and legal_cleared and fraud_cleared
      and screened_item = auction_private.auction_item_screening_snapshot(item) for share;
  if not found then return null; end if;

  return jsonb_build_object('policy_version',reputation.policy_version,
    'sales',reputation.eligible_completed_sales,'reviews',reputation.eligible_reviews,
    'star_sum',reputation.eligible_star_sum, 'verified',reputation.verified,
    'seller_screening',seller_clearance.evidence_ref,'item_screening',item_clearance.evidence_ref);
end;
$$;

revoke all on function auction_private.trusted_auction_authorization(public.catalog_items)
  from public, anon, authenticated, service_role;

create or replace function public.save_auction_submission(
  target_item uuid, request_id uuid, terms jsonb, send_for_review boolean
)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  item public.catalog_items;
  previous auction_private.auction_submissions;
  start_time timestamptz;
  end_time timestamptz;
  opening bigint;
  step bigint;
  reserve bigint;
  buy_now bigint;
  next_status text;
  next_revision integer;
  route text := 'manual';
  authorization_snapshot jsonb;
begin
  if not auction_private.is_confirmed_member() or request_id is null or send_for_review is null
    or jsonb_typeof(terms) is distinct from 'object'
    or coalesce(terms->>'starts','') !~ '^\d{4}-\d\d-\d\dT\d\d:\d\d$'
    or coalesce(terms->>'ends','') !~ '^\d{4}-\d\d-\d\dT\d\d:\d\d$' then
    return false;
  end if;
  begin
    start_time := (terms->>'starts')::timestamp at time zone 'Europe/Istanbul';
    end_time := (terms->>'ends')::timestamp at time zone 'Europe/Istanbul';
    opening := (terms->>'opening')::bigint;
    step := (terms->>'increment')::bigint;
    reserve := (terms->>'reserve')::bigint;
    buy_now := (terms->>'buyNow')::bigint;
  exception when invalid_text_representation or datetime_field_overflow or
    invalid_datetime_format or numeric_value_out_of_range then
    return false;
  end;

  if end_time <= start_time
    or not coalesce(opening between 1 and 999999999999 and step between 1 and 999999999999, false)
    or (reserve is not null and reserve not between opening and 999999999999)
    or (buy_now is not null and (buy_now <= opening or buy_now not between coalesce(reserve, opening) and 999999999999))
  then return false; end if;

  select * into item from public.catalog_items where id = target_item and seller_id = actor for update;
  if not found or not auction_private.catalog_item_can_go_to_auction(item) then return false; end if;

  select * into previous from auction_private.auction_submissions where id = request_id for update;
  if found and (previous.item_id <> item.id or previous.seller_id <> actor) then return false; end if;
  if previous.status = 'pending_review' or
    (previous.status = 'approved' and previous.moderation_route = 'trusted_auto') then
    return send_for_review and
      (previous.starts_at, previous.ends_at, previous.opening_kurus, previous.increment_kurus, previous.reserve_kurus, previous.buy_now_kurus)
        is not distinct from (start_time, end_time, opening, step, reserve, buy_now);
  end if;
  if previous.status in ('approved', 'rejected') or (send_for_review and start_time <= clock_timestamp())
    or exists (select 1 from auction_private.auctions where catalog_item_id = item.id and published)
    or exists (select 1 from auction_private.auction_submissions
      where item_id = item.id and id <> request_id and status <> 'rejected')
  then return false; end if;

  if send_for_review then
    if item.category in ('historic-paper','coins-and-medals','cultural-property')
      or auction_private.auction_item_hold_reason(item.id) is not null then route := 'flagged_review';
    else
      authorization_snapshot := auction_private.trusted_auction_authorization(item);
      if authorization_snapshot is not null then route := 'trusted_auto'; end if;
    end if;
  end if;

  if route = 'trusted_auto' and start_time <= clock_timestamp() then return false; end if;

  next_status := case when route = 'trusted_auto' then 'approved'
    when send_for_review then 'pending_review'
    when previous.status = 'changes_requested' then 'changes_requested' else 'draft' end;
  next_revision := coalesce(previous.revision, 0) + send_for_review::integer;

  insert into auction_private.auction_submissions (id,item_id,seller_id,status,revision,
    starts_at,ends_at,opening_kurus,increment_kurus,reserve_kurus,buy_now_kurus,moderation_route)
  values (request_id,item.id,actor,next_status,next_revision,start_time,end_time,opening,step,reserve,buy_now,route)
  on conflict (id) do update set status = excluded.status, revision = excluded.revision,
    starts_at = excluded.starts_at, ends_at = excluded.ends_at, opening_kurus = excluded.opening_kurus,
    increment_kurus = excluded.increment_kurus, reserve_kurus = excluded.reserve_kurus,
    buy_now_kurus = excluded.buy_now_kurus, moderation_route = excluded.moderation_route, updated_at = now()
  where auction_submissions.item_id = excluded.item_id and auction_submissions.seller_id = excluded.seller_id;
  if not found then return false; end if;

  if route = 'trusted_auto' then
    insert into auction_private.auctions (
      id,slug,title,description,seller_id,catalog_item_id,published,starts_at,ends_at,
      opening_kurus,increment_kurus,reserve_kurus,buy_now_kurus
    ) values (request_id,'auction-' || request_id,item.title,item.description,actor,item.id,true,
      start_time,end_time,opening,step,reserve,buy_now);
  end if;

  if send_for_review then
    insert into auction_private.auction_submission_events (
      submission_id,actor_id,revision,previous_status,status,reason,authorization_snapshot
    ) values (request_id,actor,next_revision,previous.status,next_status,
      case when route = 'trusted_auto' then 'Verified seller and current screening' else '' end,
      coalesce(authorization_snapshot,'{}'::jsonb) || jsonb_build_object('route',route));
  end if;
  return true;
end;
$$;
