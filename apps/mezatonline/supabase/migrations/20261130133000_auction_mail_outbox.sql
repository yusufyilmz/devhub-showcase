alter table auction_private.outbox drop constraint outbox_event_type_check;
alter table auction_private.outbox add constraint outbox_event_type_check
  check (event_type in ('bid_placed', 'auction_closed', 'order_updated'));

create table auction_private.mail_deliveries (
  delivery_key text primary key,
  recipient_id uuid not null,
  template text not null,
  locale text not null check (locale in ('en', 'tr')),
  subject text not null,
  body text not null,
  href text not null,
  status text not null check (status in ('sent', 'failed')),
  last_error text,
  attempts integer not null default 1 check (attempts > 0),
  updated_at timestamptz not null default now()
);

alter table auction_private.mail_deliveries enable row level security;
revoke all on auction_private.mail_deliveries from public, anon, authenticated, service_role;

create function auction_private.enqueue_order_mail()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'UPDATE' and new.status is not distinct from old.status then
    return new;
  end if;
  insert into auction_private.outbox (auction_id, event_type, event_key, created_at)
  values (new.auction_id, 'order_updated', gen_random_uuid(), clock_timestamp());
  return new;
end;
$$;

revoke all on function auction_private.enqueue_order_mail()
  from public, anon, authenticated, service_role;

create trigger enqueue_order_mail
  after insert or update of status on auction_private.orders
  for each row execute function auction_private.enqueue_order_mail();

create function public.list_pending_auction_mail()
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
          and earlier.buyer_id <> bid.buyer_id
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

create function public.record_auction_mail_attempt(
  delivery_key text,
  recipient uuid,
  template text,
  locale text,
  subject text,
  body text,
  href text,
  outcome text,
  failure text
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
begin
  if delivery_key is null or recipient is null or template is null or locale not in ('en', 'tr')
    or subject is null or body is null or href is null or outcome not in ('sent', 'failed') then
    return null;
  end if;
  insert into auction_private.mail_deliveries (
    delivery_key, recipient_id, template, locale, subject, body, href, status, last_error
  ) values (
    delivery_key, recipient, template, locale, subject, body, href, outcome, failure
  )
  on conflict (delivery_key) do update
    set status = excluded.status,
      last_error = excluded.last_error,
      attempts = auction_private.mail_deliveries.attempts + 1,
      updated_at = now()
    where auction_private.mail_deliveries.status = 'failed';
  return outcome;
end;
$$;

revoke all on function public.list_pending_auction_mail(),
  public.record_auction_mail_attempt(text, uuid, text, text, text, text, text, text, text)
  from public, anon, authenticated, service_role;
grant execute on function public.list_pending_auction_mail(),
  public.record_auction_mail_attempt(text, uuid, text, text, text, text, text, text, text)
  to service_role;
