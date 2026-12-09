alter table auction_private.order_delivery_events
  drop constraint order_delivery_events_auction_id_fkey,
  add constraint order_delivery_events_auction_id_fkey
    foreign key (auction_id) references auction_private.orders (auction_id) on delete cascade;

drop function public.record_auction_mail_attempt(text, uuid, text, text, text, text, text, text, text);

create function public.record_auction_mail_attempt(
  target_key text,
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
  if target_key is null or recipient is null or template is null or locale not in ('en', 'tr')
    or subject is null or body is null or href is null or outcome not in ('sent', 'failed') then
    return null;
  end if;
  insert into auction_private.mail_deliveries as delivery (
    delivery_key, recipient_id, template, locale, subject, body, href, status, last_error
  ) values (
    target_key, recipient, template, locale, subject, body, href, outcome, failure
  )
  on conflict (delivery_key) do update
    set status = excluded.status,
      last_error = excluded.last_error,
      attempts = delivery.attempts + 1,
      updated_at = now()
    where delivery.status = 'failed';
  return outcome;
end;
$$;

revoke all on function public.record_auction_mail_attempt(text, uuid, text, text, text, text, text, text, text)
  from public, anon, authenticated, service_role;
grant execute on function public.record_auction_mail_attempt(text, uuid, text, text, text, text, text, text, text)
  to service_role;
