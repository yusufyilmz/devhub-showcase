create table auction_private.auction_watches (
  account_id uuid not null references auth.users(id) on delete cascade,
  auction_id uuid not null references auction_private.auctions(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (account_id, auction_id)
);

create index auction_watches_auction on auction_private.auction_watches (auction_id);
alter table auction_private.auction_watches enable row level security;
revoke all on auction_private.auction_watches from public, anon, authenticated, service_role;

create function public.set_auction_watch(target uuid, enabled boolean)
returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
begin
  if target is null or enabled is null or not auction_private.is_confirmed_member() then
    return false;
  end if;

  if not enabled then
    delete from auction_private.auction_watches where account_id = actor and auction_id = target;
    return true;
  end if;

  insert into auction_private.auction_watches (account_id, auction_id)
  select actor, listing.id
  from auction_private.saveable_auctions as listing
  join auction_private.auctions as lot on lot.id = listing.id
  where listing.id = target and lot.state = 'pending' and lot.ends_at > statement_timestamp()
  on conflict do nothing;

  return exists (
    select 1
    from auction_private.auction_watches as watch
    join auction_private.saveable_auctions as listing on listing.id = watch.auction_id
    where watch.account_id = actor and watch.auction_id = target
  );
end;
$$;

create function public.read_auction_watch_state(lot_slug text)
returns table (target uuid, active boolean)
language sql stable security definer set search_path = ''
as $$
  select listing.id, watch.auction_id is not null
  from auction_private.saveable_auctions as listing
  join auction_private.auctions as lot on lot.id = listing.id
  left join auction_private.auction_watches as watch on watch.auction_id = lot.id
    and watch.account_id = (select auth.uid())
  where listing.slug = lot_slug and (select auction_private.is_confirmed_member())
    and (watch.auction_id is not null or (lot.state = 'pending' and lot.ends_at > statement_timestamp()));
$$;

create function public.read_auction_collections()
returns table (
  target uuid, saved boolean, watching boolean, slug text, title text, seller text,
  starts_at timestamptz, ends_at timestamptz, status text, photo_folder text, image_order text[]
)
language sql stable security definer set search_path = ''
as $$
  with member_collections as (
    select favorite.auction_id, true as saved, false as watching
    from auction_private.auction_favorites as favorite
    where favorite.account_id = (select auth.uid())
    union all
    select watch.auction_id, false, true
    from auction_private.auction_watches as watch
    where watch.account_id = (select auth.uid())
  ), merged as (
    select auction_id, bool_or(saved) as saved, bool_or(watching) as watching
    from member_collections group by auction_id
  )
  select merged.auction_id, merged.saved, merged.watching, listing.slug, listing.title,
    coalesce('@' || profile.username, legacy.display_name), lot.starts_at, lot.ends_at,
    case
      when lot.id is null then null
      when lot.state <> 'pending' then lot.state
      when statement_timestamp() < lot.starts_at then 'scheduled'
      when statement_timestamp() >= lot.ends_at then 'closing'
      else 'open'
    end,
    case when media.visible then media.folder end,
    case when media.visible then item.image_order end
  from merged
  left join auction_private.saveable_auctions as listing on listing.id = merged.auction_id
  left join auction_private.auctions as lot on lot.id = listing.id
  left join auction_private.followable_member_profiles as profile on profile.user_id = lot.seller_id
  left join public.seller_applications as legacy on legacy.applicant_id = lot.seller_id
    and legacy.status = 'verified'
  left join public.catalog_items as item on item.id = lot.catalog_item_id and item.seller_id = lot.seller_id
  left join lateral (
    select item.seller_id::text || '/' || item.id::text as folder,
      public.can_read_member_item_image(item.seller_id::text || '/' || item.id::text || '/cover') as visible
  ) as media on item.id is not null
  where (select auction_private.is_confirmed_member())
  order by lot.ends_at nulls last, merged.auction_id;
$$;

revoke all on function public.set_auction_watch(uuid, boolean),
  public.read_auction_watch_state(text), public.read_auction_collections()
  from public, anon, authenticated, service_role;
grant execute on function public.set_auction_watch(uuid, boolean),
  public.read_auction_watch_state(text), public.read_auction_collections() to authenticated;
