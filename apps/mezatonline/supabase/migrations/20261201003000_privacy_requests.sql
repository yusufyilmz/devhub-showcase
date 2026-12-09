-- Member privacy requests. This is an operational record, not an approved KVKK notice.
create table auction_private.privacy_requests (
  request_id uuid primary key default gen_random_uuid(),
  account_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('access', 'correction', 'deletion', 'objection', 'other')),
  note text not null check (char_length(note) between 1 and 1000),
  status text not null default 'received'
    check (status in ('received', 'identity_checked', 'fulfilled', 'refused')),
  created_at timestamptz not null default now()
);

create table auction_private.privacy_request_events (
  event_id bigint generated always as identity primary key,
  request_id uuid not null references auction_private.privacy_requests (request_id) on delete cascade,
  actor_id uuid not null,
  previous_status text,
  next_status text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

alter table auction_private.privacy_requests enable row level security;
alter table auction_private.privacy_request_events enable row level security;
revoke all on auction_private.privacy_requests, auction_private.privacy_request_events
  from public, anon, authenticated, service_role;

create function public.submit_privacy_request(kind text, note text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  created uuid;
  clean_note text := btrim(coalesce(note, ''));
begin
  if actor is null or not auction_private.is_confirmed_member()
    or kind not in ('access', 'correction', 'deletion', 'objection', 'other')
    or char_length(clean_note) not between 1 and 1000 then
    return null;
  end if;
  insert into auction_private.privacy_requests (account_id, kind, note)
  values (actor, kind, clean_note)
  returning request_id into created;
  insert into auction_private.privacy_request_events (request_id, actor_id, next_status, note)
  values (created, actor, 'received', clean_note);
  return created;
end;
$$;

create function public.read_my_privacy_requests()
returns table (request_id uuid, kind text, status text, created_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select request.request_id, request.kind, request.status, request.created_at
  from auction_private.privacy_requests as request
  where request.account_id = auth.uid() and auction_private.is_confirmed_member()
  order by request.created_at, request.request_id;
$$;

create function public.read_privacy_request_queue()
returns table (
  request_id uuid,
  account_id uuid,
  kind text,
  status text,
  created_at timestamptz,
  event_id bigint,
  actor_id uuid,
  previous_status text,
  next_status text,
  event_note text,
  event_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select request.request_id, request.account_id, request.kind, request.status, request.created_at,
    event.event_id, event.actor_id, event.previous_status, event.next_status, event.note, event.created_at
  from auction_private.privacy_requests as request
  join auction_private.privacy_request_events as event on event.request_id = request.request_id
  where public.has_pilot_scope('manage_roles')
  order by request.created_at, event.event_id;
$$;

create function public.advance_privacy_request(target uuid, next_status text, note text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  current auction_private.privacy_requests;
  clean_note text := btrim(coalesce(note, ''));
begin
  if actor is null or not public.has_pilot_scope('manage_roles')
    or char_length(clean_note) not between 1 and 1000 then
    return null;
  end if;
  select * into current from auction_private.privacy_requests where request_id = target for update;
  if current.request_id is null then return null; end if;
  if not (
    (current.status = 'received' and next_status = 'identity_checked')
    or (current.status = 'identity_checked' and next_status in ('fulfilled', 'refused'))
  ) then
    return null;
  end if;
  update auction_private.privacy_requests set status = next_status where request_id = target;
  insert into auction_private.privacy_request_events (
    request_id, actor_id, previous_status, next_status, note
  ) values (target, actor, current.status, next_status, clean_note);
  return next_status;
end;
$$;

revoke all on function public.submit_privacy_request(text, text),
  public.read_my_privacy_requests(),
  public.read_privacy_request_queue(),
  public.advance_privacy_request(uuid, text, text)
  from public, anon, authenticated, service_role;
grant execute on function public.submit_privacy_request(text, text),
  public.read_my_privacy_requests()
  to authenticated;
grant execute on function public.read_privacy_request_queue(),
  public.advance_privacy_request(uuid, text, text)
  to authenticated;
