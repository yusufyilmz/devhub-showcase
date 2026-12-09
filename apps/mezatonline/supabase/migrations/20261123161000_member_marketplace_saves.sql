create table auction_private.item_likes (
  account_id uuid not null references auth.users(id) on delete cascade,
  item_id uuid not null references public.catalog_items(id) on delete cascade,
  primary key (account_id, item_id)
);

create index item_likes_item on auction_private.item_likes (item_id);
alter table auction_private.item_likes enable row level security;
revoke all on auction_private.item_likes from public, anon, authenticated, service_role;

create view auction_private.followable_member_profiles as
  select profile.user_id, profile.username
  from public.profiles as profile
  join public.personal_stores as store on store.user_id = profile.user_id and store.is_public
  where profile.username ~ '^[a-z0-9_]{3,30}$'
    and profile.username not in ('account', 'admin', 'api', 'auctions', 'auth', 'catalog',
      'profile', 'robots', 'sitemap', 'stores', 'theme');

create view auction_private.likeable_member_items as
  select item.id, item.title, profile.username
  from public.catalog_items as item
  join auction_private.followable_member_profiles as profile on profile.user_id = item.seller_id
  where auction_private.catalog_inventory_is_visible(item);

revoke all on auction_private.followable_member_profiles, auction_private.likeable_member_items
  from public, anon, authenticated, service_role;

create or replace view auction_private.saveable_auctions as
  select lot.id, lot.slug, lot.title, lot.seller_id
  from auction_private.auctions as lot
  left join auction_private.auction_submissions as submission on submission.id = lot.id
  where lot.published and lot.slug ~ '^[a-z0-9-]{1,80}$'
    and (submission.id is null or submission.status = 'approved');

create or replace function public.read_auction_save_state(target uuid)
returns table (seller_id uuid, saved boolean, following boolean)
language sql stable security definer set search_path = ''
as $$
  select case when lot.seller_id <> auth.uid() and (
      member.user_id is not null or legacy.applicant_id is not null
    ) then lot.seller_id end, favorite.auction_id is not null, follow.seller_id is not null
  from auction_private.saveable_auctions as lot
  left join auction_private.auction_favorites as favorite
    on favorite.auction_id = lot.id and favorite.account_id = (select auth.uid())
  left join auction_private.seller_follows as follow
    on follow.seller_id = lot.seller_id and follow.account_id = (select auth.uid())
  left join auction_private.followable_member_profiles as member on member.user_id = lot.seller_id
  left join public.seller_applications as legacy
    on legacy.applicant_id = lot.seller_id and legacy.status = 'verified'
  where lot.id = target and (select auth.uid()) is not null;
$$;

create or replace function public.read_marketplace_saves()
returns table (kind text, target uuid, title text, slug text)
language sql stable security definer set search_path = ''
as $$
  select 'auction'::text, favorite.auction_id, lot.title, lot.slug
  from auction_private.auction_favorites as favorite
  left join auction_private.saveable_auctions as lot on lot.id = favorite.auction_id
  where favorite.account_id = (select auth.uid())
  union all
  select 'item'::text, favorite.item_id, item.title, item.username
  from auction_private.item_likes as favorite
  left join auction_private.likeable_member_items as item on item.id = favorite.item_id
  where favorite.account_id = (select auth.uid())
  union all
  select 'seller'::text, follow.seller_id, coalesce('@' || member.username, legacy.display_name),
    member.username
  from auction_private.seller_follows as follow
  left join auction_private.followable_member_profiles as member on member.user_id = follow.seller_id
  left join public.seller_applications as legacy on legacy.applicant_id = follow.seller_id
    and legacy.status = 'verified'
  where follow.account_id = (select auth.uid())
  order by 1, 3, 2;
$$;

create or replace function public.set_marketplace_save(save_kind text, target uuid, enabled boolean)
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
      delete from auction_private.auction_favorites where account_id = actor and auction_id = target;
    elsif exists (select 1 from auction_private.saveable_auctions where id = target) then
      insert into auction_private.auction_favorites (account_id, auction_id) values (actor, target)
        on conflict do nothing;
    else
      return false;
    end if;
  elsif save_kind = 'item' then
    if not enabled then
      delete from auction_private.item_likes where account_id = actor and item_id = target;
    elsif exists (select 1 from auction_private.likeable_member_items where id = target) then
      insert into auction_private.item_likes (account_id, item_id) values (actor, target)
        on conflict do nothing;
    else
      return false;
    end if;
  elsif save_kind = 'seller' then
    if not enabled then
      delete from auction_private.seller_follows where account_id = actor and seller_id = target;
    elsif actor <> target and (
      exists (select 1 from auction_private.followable_member_profiles where user_id = target)
      or exists (select 1 from public.seller_applications where applicant_id = target and status = 'verified')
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

-- Public counts are available only for public targets. Viewer state comes from the
-- current session. Neither this RPC nor the private tables expose follower identities.
create function public.read_marketplace_engagement(
  save_kind text, target uuid default null, target_username text default null
)
returns table (control_target uuid, active boolean, total bigint)
language sql stable security definer set search_path = ''
as $$
  with actor as (
    select id from auth.users where id = auth.uid() and email_confirmed_at is not null
  )
  select case when exists (select 1 from actor) then item.id end,
    exists (
      select 1 from auction_private.item_likes
      where item_id = item.id and account_id = (select id from actor)
    ),
    (select count(*) from auction_private.item_likes where item_id = item.id)
  from auction_private.likeable_member_items as item
  where save_kind = 'item' and item.id = target
  union all
  select case when (select id from actor) <> profile.user_id then profile.user_id end,
    exists (
      select 1 from auction_private.seller_follows
      where seller_id = profile.user_id and account_id = (select id from actor)
    ),
    (select count(*) from auction_private.seller_follows where seller_id = profile.user_id)
  from auction_private.followable_member_profiles as profile
  where save_kind = 'seller' and profile.username = target_username
  union all
  select case when exists (select 1 from actor) then lot.id end,
    exists (
      select 1 from auction_private.auction_favorites
      where auction_id = lot.id and account_id = (select id from actor)
    ),
    (select count(*) from auction_private.auction_favorites where auction_id = lot.id)
  from auction_private.saveable_auctions as lot
  where save_kind = 'auction' and lot.id = target;
$$;

revoke all on function public.read_marketplace_engagement(text, uuid, text)
  from public, anon, authenticated, service_role;
grant execute on function public.read_marketplace_engagement(text, uuid, text)
  to anon, authenticated;
