create table auction_private.auction_submissions (
  id uuid primary key,
  item_id uuid not null references public.catalog_items (id),
  seller_id uuid not null references auth.users (id),
  status text not null check (status in ('draft','pending_review','changes_requested','rejected','approved')),
  revision integer not null default 0 check (revision >= 0),
  starts_at timestamptz not null,
  ends_at timestamptz not null check (ends_at > starts_at),
  opening_kurus bigint not null check (opening_kurus between 1 and 999999999999),
  increment_kurus bigint not null check (increment_kurus between 1 and 999999999999),
  reserve_kurus bigint check (reserve_kurus between opening_kurus and 999999999999),
  buy_now_kurus bigint check (
    buy_now_kurus > opening_kurus and buy_now_kurus between coalesce(reserve_kurus, opening_kurus) and 999999999999
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index one_active_submission_per_item on auction_private.auction_submissions (item_id)
  where status <> 'rejected';
create index auction_submissions_owner on auction_private.auction_submissions (seller_id, updated_at desc);
create index auction_submissions_review on auction_private.auction_submissions (updated_at, id)
  where status = 'pending_review';

create table auction_private.auction_submission_events (
  id bigint generated always as identity primary key,
  submission_id uuid not null references auction_private.auction_submissions (id) on delete cascade,
  actor_id uuid not null,
  revision integer not null,
  previous_status text,
  status text not null,
  reason text not null default '',
  created_at timestamptz not null default now()
);
create index auction_submission_events_history on auction_private.auction_submission_events (submission_id, id desc);

alter table auction_private.auction_submissions enable row level security;
alter table auction_private.auction_submission_events enable row level security;
revoke all on auction_private.auction_submissions, auction_private.auction_submission_events
  from public, anon, authenticated, service_role;

create function auction_private.catalog_item_can_go_to_auction(item public.catalog_items)
returns boolean language sql stable set search_path = ''
as $$
  select item.inventory_visibility is distinct from 'archived'
    and (item.status = 'approved' or (
      item.status = 'draft' and item.category not in ('historic-paper', 'coins-and-medals', 'cultural-property')
    ));
$$;
revoke all on function auction_private.catalog_item_can_go_to_auction(public.catalog_items)
  from public, anon, authenticated;

create function auction_private.catalog_item_auction_locked(target_item uuid)
returns boolean language sql stable set search_path = ''
as $$
  select exists (
    select 1 from auction_private.auction_submissions
    where item_id = target_item and status in ('pending_review', 'approved')
  );
$$;
revoke all on function auction_private.catalog_item_auction_locked(uuid)
  from public, anon, authenticated;

create function auction_private.protect_submitted_catalog_item()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if auction_private.catalog_item_auction_locked(old.id) and (
    (new.title, new.description, new.category, new.store_id, new.status, new.image_order)
      is distinct from (old.title, old.description, old.category, old.store_id, old.status, old.image_order)
    or (new.inventory_visibility = 'archived' and exists (
      select 1 from auction_private.auction_submissions where item_id = old.id and status = 'pending_review'
    ))
  ) then
    raise exception 'auction_submission_locked';
  end if;
  return new;
end;
$$;
revoke all on function auction_private.protect_submitted_catalog_item() from public, anon, authenticated;

create trigger protect_submitted_catalog_item
  before update on public.catalog_items
  for each row execute function auction_private.protect_submitted_catalog_item();

create or replace function auction_private.check_catalog_publication()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if new.catalog_item_id is not null and not exists (
    select 1 from public.catalog_items as item
    where item.id = new.catalog_item_id and item.seller_id = new.seller_id and (
      exists (
        select 1 from public.seller_applications as seller
        where seller.applicant_id = item.seller_id
          and (not new.published or (item.status = 'approved' and seller.status = 'verified'))
      ) or exists (
        select 1 from auction_private.auction_submissions as submission
        where submission.id = new.id and submission.item_id = item.id
          and submission.seller_id = item.seller_id and submission.status = 'approved'
      )
    )
  ) then
    raise exception 'catalog_item_not_eligible';
  end if;
  return new;
end;
$$;

create function public.save_auction_submission(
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
  if previous.status = 'pending_review' then
    return send_for_review and
      (previous.starts_at, previous.ends_at, previous.opening_kurus, previous.increment_kurus, previous.reserve_kurus, previous.buy_now_kurus)
        is not distinct from (start_time, end_time, opening, step, reserve, buy_now);
  end if;
  if previous.status in ('approved', 'rejected') or (send_for_review and start_time <= clock_timestamp())
    or exists (select 1 from auction_private.auctions where catalog_item_id = item.id and published)
    or exists (select 1 from auction_private.auction_submissions
      where item_id = item.id and id <> request_id and status <> 'rejected')
  then return false; end if;

  next_status := case when send_for_review then 'pending_review'
    when previous.status = 'changes_requested' then 'changes_requested' else 'draft' end;
  next_revision := coalesce(previous.revision, 0) + send_for_review::integer;

  insert into auction_private.auction_submissions (id,item_id,seller_id,status,revision,
    starts_at,ends_at,opening_kurus,increment_kurus,reserve_kurus,buy_now_kurus)
  values (request_id,item.id,actor,next_status,next_revision,start_time,end_time,opening,step,reserve,buy_now)
  on conflict (id) do update set status = excluded.status, revision = excluded.revision,
    starts_at = excluded.starts_at, ends_at = excluded.ends_at, opening_kurus = excluded.opening_kurus,
    increment_kurus = excluded.increment_kurus, reserve_kurus = excluded.reserve_kurus,
    buy_now_kurus = excluded.buy_now_kurus, updated_at = now()
  where auction_submissions.item_id = excluded.item_id and auction_submissions.seller_id = excluded.seller_id;
  if not found then return false; end if;

  if send_for_review then
    insert into auction_private.auction_submission_events (submission_id, actor_id, revision, previous_status, status)
    values (request_id, actor, next_revision, previous.status, next_status);
  end if;
  return true;
end;
$$;
revoke all on function public.save_auction_submission(uuid, uuid, jsonb, boolean) from public, anon, authenticated;
grant execute on function public.save_auction_submission(uuid, uuid, jsonb, boolean) to authenticated;

create function public.decide_auction_submission(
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
    or char_length(note) > 1000 or (decision <> 'approved' and note = '') then return false;
  end if;

  select c.* into item from public.catalog_items as c
  join auction_private.auction_submissions as s on s.item_id = c.id
  where s.id = request_id and s.seller_id <> actor for update of c;
  if not found then return false; end if;
  select * into request from auction_private.auction_submissions where id = request_id for update;
  if not found or request.status <> 'pending_review'
    or request.revision is distinct from expected_revision then return false; end if;

  if decision = 'approved' and (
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
revoke all on function public.decide_auction_submission(uuid, text, integer, text) from public, anon, authenticated;
grant execute on function public.decide_auction_submission(uuid, text, integer, text) to authenticated;

create function public.read_auction_submissions(review_queue boolean default false)
returns table (
  id uuid, item_id uuid, title text, description text, category text,
  status text, revision integer, starts text, ends text, opening bigint,
  increment bigint, reserve bigint, buy_now bigint, auction_slug text, history jsonb,
  photo_folder text, image_order text[]
)
language sql stable security definer set search_path = ''
as $$
  select s.id, s.item_id, item.title, item.description, item.category,
    case
      when lot.state in ('sold', 'unsold') then lot.state
      when lot.published and lot.starts_at > statement_timestamp() then 'scheduled'
      when lot.published and lot.ends_at > statement_timestamp() then 'live'
      else s.status
    end,
    s.revision,
    to_char(s.starts_at at time zone 'Europe/Istanbul', 'YYYY-MM-DD"T"HH24:MI'),
    to_char(s.ends_at at time zone 'Europe/Istanbul', 'YYYY-MM-DD"T"HH24:MI'),
    s.opening_kurus, s.increment_kurus, s.reserve_kurus, s.buy_now_kurus,
    case when lot.published then lot.slug end,
    coalesce((
      select jsonb_agg(jsonb_build_object('id', e.id, 'status', e.status, 'reason', e.reason) order by e.id desc)
      from auction_private.auction_submission_events as e where e.submission_id = s.id
    ), '[]'::jsonb),
    item.seller_id::text || '/' || item.id::text, item.image_order
  from auction_private.auction_submissions as s
  join public.catalog_items as item on item.id = s.item_id
  left join auction_private.auctions as lot on lot.id = s.id
  where (not review_queue and s.seller_id = (select auth.uid()) and (select auction_private.is_confirmed_member()))
    or (review_queue and s.status = 'pending_review' and s.seller_id <> (select auth.uid())
      and (select public.has_pilot_scope('review_catalog')))
  order by case when review_queue then s.updated_at end asc, s.updated_at desc, s.id;
$$;
revoke all on function public.read_auction_submissions(boolean) from public, anon, authenticated;
grant execute on function public.read_auction_submissions(boolean) to authenticated;

-- Reputation-backed approvals will require the completed-order evaluation and screening in MT-052.

create or replace function public.can_write_catalog_image(object_name text)
returns boolean language plpgsql volatile security definer set search_path = ''
as $$
declare
  folders text[] := storage.foldername(object_name);
  target uuid;
begin
  if folders[1] is distinct from (select auth.uid())::text
    or cardinality(folders) <> 2
    or coalesce(folders[2], '') !~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$'
    or not auction_private.is_confirmed_member() then return false; end if;

  select id into target from public.catalog_items
  where id = folders[2]::uuid and seller_id = (select auth.uid())
    and status in ('draft', 'changes_requested') and inventory_visibility is distinct from 'archived'
  for share;

  -- Check submission state after acquiring the item lock.
  return found and not auction_private.catalog_item_auction_locked(target);
end;
$$;

create or replace function public.reorder_catalog_item_image(target_item uuid, image_name text, move_by integer)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  item public.catalog_items;
  ordered text[];
  current_position integer;
  next_position integer;
begin
  if move_by is null or move_by not in (-1, 1) or not auction_private.is_confirmed_member() then
    return false;
  end if;
  select * into item from public.catalog_items where id = target_item and seller_id = (select auth.uid())
    and not auction_private.catalog_item_auction_locked(id)
    and status in ('draft', 'changes_requested') and inventory_visibility is distinct from 'archived' for update;
  if not found then return false; end if;

  select array_agg(split_part(object.name, '/', 3)
    order by array_position(item.image_order, split_part(object.name, '/', 3)), object.created_at, object.name)
  into ordered
  from storage.objects as object
  where object.bucket_id = 'catalog-draft-images'
    and storage.foldername(object.name) = array[item.seller_id::text, item.id::text];

  current_position := array_position(ordered, image_name);
  if current_position is null then return false; end if;
  next_position := current_position + move_by;
  if next_position not between 1 and cardinality(ordered) then return true; end if;
  ordered[current_position] := ordered[next_position];
  ordered[next_position] := image_name;
  update public.catalog_items set image_order = ordered where id = target_item;
  return true;
end;
$$;
revoke all on function public.reorder_catalog_item_image(uuid, text, integer) from public, anon, authenticated;
grant execute on function public.reorder_catalog_item_image(uuid, text, integer) to authenticated;


create function public.can_read_auction_submission_image(object_name text)
returns boolean language sql stable security definer set search_path = ''
as $$
  select public.has_pilot_scope('review_catalog') and cardinality(storage.foldername(object_name)) = 2
    and exists (
      select 1 from auction_private.auction_submissions as submission
      where submission.status = 'pending_review' and submission.seller_id <> (select auth.uid())
        and submission.seller_id::text = (storage.foldername(object_name))[1]
        and submission.item_id::text = (storage.foldername(object_name))[2]
    );
$$;
revoke all on function public.can_read_auction_submission_image(text) from public, anon, authenticated;
grant execute on function public.can_read_auction_submission_image(text) to authenticated;

create policy "Review images for submitted auctions" on storage.objects
  for select to authenticated using (
    bucket_id = 'catalog-draft-images' and public.can_read_auction_submission_image(name)
  );
