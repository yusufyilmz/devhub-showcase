-- Realtime channel authorization follows the published-lot read boundary.
create function auction_private.can_receive_auction_refresh(channel_topic text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select starts_with(channel_topic, 'auction:') and exists (
    select 1 from auction_private.auctions
    where slug = substring(channel_topic from 9) and published
  );
$$;

revoke all on function auction_private.can_receive_auction_refresh(text)
  from public, anon, authenticated, service_role;
grant execute on function auction_private.can_receive_auction_refresh(text) to authenticated;

create policy "Receive published auction refreshes"
  on realtime.messages for select to authenticated
  using (
    extension = 'broadcast'
    and topic = (select realtime.topic())
    and (select auction_private.can_receive_auction_refresh(realtime.topic()))
  );

create function auction_private.broadcast_auction_refresh()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  lot_slug text;
begin
  select slug into lot_slug from auction_private.auctions
  where id = new.auction_id and published;

  if lot_slug is not null then
    perform realtime.send('{}'::jsonb, 'auction_changed', 'auction:' || lot_slug, true);
  end if;
  return new;
end;
$$;

revoke all on function auction_private.broadcast_auction_refresh()
  from public, anon, authenticated, service_role;

-- The outbox already records accepted bids, Buy Now, and scheduled settlement.
create trigger broadcast_auction_refresh
  after insert on auction_private.outbox
  for each row when (new.event_type in ('bid_placed', 'auction_closed'))
  execute function auction_private.broadcast_auction_refresh();
