create table auction_private.auction_item_hold_events (
  id bigint generated always as identity primary key,
  item_id uuid not null references public.catalog_items(id) on delete cascade,
  submission_id uuid not null references auction_private.auction_submissions(id),
  actor_id uuid not null,
  held boolean not null,
  reason text not null check (char_length(btrim(reason)) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index auction_item_hold_history on auction_private.auction_item_hold_events (item_id, id desc);
alter table auction_private.auction_item_hold_events enable row level security;
revoke all on auction_private.auction_item_hold_events from public, anon, authenticated, service_role;

create function auction_private.auction_item_hold_reason(target uuid)
returns text language sql stable set search_path = ''
as $$
  select case when held then reason end
  from auction_private.auction_item_hold_events
  where item_id = target
  order by id desc limit 1;
$$;
revoke all on function auction_private.auction_item_hold_reason(uuid)
  from public, anon, authenticated, service_role;

create function public.read_auction_item_holds()
returns table (item_id uuid, reason text)
language sql stable security definer set search_path = ''
as $$
  select submission.item_id, hold.reason
  from auction_private.auction_submissions as submission
  cross join lateral (
    select auction_private.auction_item_hold_reason(submission.item_id) as reason
  ) as hold
  where submission.status = 'pending_review' and submission.seller_id <> auth.uid()
    and hold.reason is not null and (select public.has_pilot_scope('review_catalog'));
$$;

create function public.set_auction_item_hold(
  request_id uuid, expected_revision integer, next_held boolean, reason text
)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  request auction_private.auction_submissions;
  target uuid;
  note text := btrim(coalesce(reason, ''));
  actor uuid := auth.uid();
begin
  if next_held is null or char_length(note) not between 1 and 1000
    or not public.has_pilot_scope('review_catalog')
    or (not next_held and not public.has_pilot_scope('manage_roles')) then
    return false;
  end if;

  -- Use the same lock order as approval. A hold and approval cannot both win.
  select item.id into target
  from public.catalog_items as item
  join auction_private.auction_submissions as submission on submission.item_id = item.id
  where submission.id = request_id and submission.seller_id <> actor
  for update of item;
  if not found then return false; end if;

  select * into request from auction_private.auction_submissions where id = request_id for update;
  if not found or request.status <> 'pending_review'
    or request.revision is distinct from expected_revision then return false; end if;
  if (auction_private.auction_item_hold_reason(target) is not null) = next_held then
    return true;
  end if;

  insert into auction_private.auction_item_hold_events (item_id, submission_id, actor_id, held, reason)
  values (target, request_id, actor, next_held, note);
  return true;
end;
$$;

revoke all on function public.read_auction_item_holds(),
  public.set_auction_item_hold(uuid, integer, boolean, text)
  from public, anon, authenticated, service_role;
grant execute on function public.read_auction_item_holds(),
  public.set_auction_item_hold(uuid, integer, boolean, text)
  to authenticated;

create or replace function public.decide_auction_submission(
  request_id uuid, decision text, expected_revision integer, reason text
)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  item public.catalog_items;
  request auction_private.auction_submissions;
  note text := btrim(coalesce(reason, ''));
begin
  if not public.has_pilot_scope('review_catalog')
    or decision is null or decision not in ('approved','changes_requested','rejected')
    or char_length(note) not between 1 and 1000 then return false;
  end if;

  select c.* into item from public.catalog_items as c
  join auction_private.auction_submissions as s on s.item_id = c.id
  where s.id = request_id and s.seller_id <> actor for update of c;
  if not found then return false; end if;
  select * into request from auction_private.auction_submissions where id = request_id for update;
  if not found or request.status <> 'pending_review'
    or request.revision is distinct from expected_revision then return false; end if;

  if decision = 'approved' and (
    auction_private.auction_item_hold_reason(item.id) is not null or
    not auction_private.catalog_item_can_go_to_auction(item) or request.starts_at <= clock_timestamp()
    or exists (select 1 from auction_private.auctions where catalog_item_id = item.id and published)
  ) then return false; end if;

  update auction_private.auction_submissions set status = decision, updated_at = now() where id = request_id;

  if decision = 'approved' then
    insert into auction_private.auctions (
      id, slug, title, description, seller_id, catalog_item_id, published, starts_at, ends_at,
      opening_kurus, increment_kurus, reserve_kurus, buy_now_kurus
    ) values (
      request.id, 'auction-' || request.id, item.title, item.description, item.seller_id, item.id, true,
      request.starts_at, request.ends_at, request.opening_kurus, request.increment_kurus,
      request.reserve_kurus, request.buy_now_kurus
    );
  end if;

  insert into auction_private.auction_submission_events (submission_id, actor_id, revision, previous_status, status, reason)
  values (request_id, actor, request.revision, request.status, decision, note);
  return true;
end;
$$;
