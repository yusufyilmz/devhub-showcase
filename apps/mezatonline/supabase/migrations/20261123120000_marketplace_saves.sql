create table auction_private.auction_favorites (
  account_id uuid not null references auth.users(id) on delete cascade,
  auction_id uuid not null references auction_private.auctions(id) on delete cascade,
  primary key (account_id, auction_id)
);

create table auction_private.seller_follows (
  account_id uuid not null references auth.users(id) on delete cascade,
  seller_id uuid not null references auth.users(id) on delete cascade,
  primary key (account_id, seller_id)
);

create index auction_favorites_auction on auction_private.auction_favorites (auction_id);
create index seller_follows_seller on auction_private.seller_follows (seller_id);

alter table auction_private.auction_favorites enable row level security;
alter table auction_private.seller_follows enable row level security;
revoke all on auction_private.auction_favorites, auction_private.seller_follows
  from public, anon, authenticated, service_role;

create view auction_private.saveable_auctions as
  select lot.id, lot.slug, item.title, seller.applicant_id as seller_id
  from auction_private.auctions as lot
  join public.catalog_items as item on item.id = lot.catalog_item_id
    and item.seller_id = lot.seller_id and item.status = 'approved'
  join public.seller_applications as seller on seller.applicant_id = item.seller_id
    and seller.status = 'verified'
  where lot.published and lot.slug ~ '^[a-z0-9-]{1,80}$';

revoke all on auction_private.saveable_auctions from public, anon, authenticated, service_role;

create function public.read_auction_save_state(target uuid)
returns table (seller_id uuid, saved boolean, following boolean)
language sql stable security definer set search_path = ''
as $$
  select lot.seller_id, favorite.auction_id is not null, follow.seller_id is not null
  from auction_private.saveable_auctions as lot
  left join auction_private.auction_favorites as favorite
    on favorite.auction_id = lot.id and favorite.account_id = (select auth.uid())
  left join auction_private.seller_follows as follow
    on follow.seller_id = lot.seller_id and follow.account_id = (select auth.uid())
  where lot.id = target and (select auth.uid()) is not null;
$$;

create function public.read_marketplace_saves()
returns table (kind text, target uuid, title text, slug text)
language sql stable security definer set search_path = ''
as $$
  select 'auction'::text, favorite.auction_id, lot.title, lot.slug
  from auction_private.auction_favorites as favorite
  left join auction_private.saveable_auctions as lot on lot.id = favorite.auction_id
  where favorite.account_id = (select auth.uid())
  union all
  select 'seller'::text, follow.seller_id, seller.display_name, null::text
  from auction_private.seller_follows as follow
  left join public.seller_applications as seller on seller.applicant_id = follow.seller_id
    and seller.status = 'verified'
  where follow.account_id = (select auth.uid())
  order by 1, 3, 2;
$$;

create function public.set_marketplace_save(save_kind text, target uuid, enabled boolean)
returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := auth.uid();
begin
  if target is null or enabled is null or not exists (
    select 1 from auth.users where id = actor and email_confirmed_at is not null
  ) then
    return false;
  end if;

  if save_kind = 'auction' then
    if not enabled then
      delete from auction_private.auction_favorites
        where account_id = actor and auction_id = target;
    elsif exists (select 1 from auction_private.saveable_auctions where id = target) then
      insert into auction_private.auction_favorites (account_id, auction_id) values (actor, target)
        on conflict do nothing;
    else
      return false;
    end if;
  elsif save_kind = 'seller' then
    if not enabled then
      delete from auction_private.seller_follows
        where account_id = actor and seller_id = target;
    elsif exists (
      select 1 from public.seller_applications where applicant_id = target and status = 'verified'
    ) then
      insert into auction_private.seller_follows (account_id, seller_id) values (actor, target)
        on conflict do nothing;
    else
      return false;
    end if;
  else
    return false;
  end if;

  return true;
end;
$$;

revoke all on function public.read_auction_save_state(uuid),
  public.read_marketplace_saves(), public.set_marketplace_save(text, uuid, boolean)
  from public, anon, authenticated, service_role;
grant execute on function public.read_auction_save_state(uuid),
  public.read_marketplace_saves(), public.set_marketplace_save(text, uuid, boolean)
  to authenticated;
