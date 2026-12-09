alter table auction_private.seller_reputation_decisions add column actor_id uuid;

create function auction_private.seller_reputation_lock(target uuid)
returns void language sql volatile set search_path = ''
as $$
  select pg_advisory_xact_lock(hashtextextended('seller-reputation:' || target::text, 0));
$$;

create function auction_private.evaluate_seller_reputation(target uuid, trigger_event text, reason text)
returns auction_private.seller_reputation language plpgsql set search_path = ''
as $$
declare
  policy auction_private.seller_verification_policies;
  prior auction_private.seller_reputation;
  result auction_private.seller_reputation;
  sales integer;
  reviews integer;
  stars integer;
  qualified boolean;
begin
  perform auction_private.seller_reputation_lock(target);
  if not exists (select 1 from auth.users where id = target) then return null; end if;
  select * into policy from auction_private.seller_verification_policies order by version desc limit 1;
  select * into prior from auction_private.seller_reputation where user_id = target;
  select count(sale.auction_id), count(review.auction_id), coalesce(sum(review.stars),0)
    into sales,reviews,stars
  from auction_private.eligible_seller_sales as sale
  left join auction_private.seller_reviews as review on review.auction_id = sale.auction_id and review.state = 'active'
  where sale.seller_id = target;

  qualified := sales >= policy.min_completed_sales and reviews >= policy.min_eligible_reviews
    and stars >= policy.min_average_stars * reviews
    and not coalesce(prior.risk_hold,false)
    and exists (select 1 from auth.users where id = target and email_confirmed_at is not null);
  insert into auction_private.seller_reputation (
    user_id, eligible_completed_sales, eligible_reviews, eligible_star_sum, verified, policy_version, evaluated_at
  ) values (target,sales,reviews,stars,qualified,policy.version,now())
  on conflict (user_id) do update set
    eligible_completed_sales = excluded.eligible_completed_sales,
    eligible_reviews = excluded.eligible_reviews,
    eligible_star_sum = excluded.eligible_star_sum, verified = excluded.verified,
    policy_version = excluded.policy_version, evaluated_at = excluded.evaluated_at
  returning * into result;

  if (coalesce(prior.verified,false), coalesce(prior.eligible_completed_sales,0),
    coalesce(prior.eligible_reviews,0), coalesce(prior.eligible_star_sum,0), prior.policy_version)
    is distinct from (result.verified,sales,reviews,stars,policy.version)
    or trigger_event in ('trust_hold','admin_override') then
    insert into auction_private.seller_reputation_decisions (
      user_id,previous_verified,new_verified,policy_version,inputs,trigger_event,reason,actor_id
    ) values (target,coalesce(prior.verified,false),qualified,policy.version,
      jsonb_build_object('sales',sales,'reviews',reviews,'star_sum',stars,
        'average',stars::numeric / nullif(reviews,0),'risk_hold',result.risk_hold),trigger_event,reason,auth.uid());
  end if;
  return result;
end;
$$;

create function auction_private.on_seller_review_changed()
returns trigger language plpgsql set search_path = ''
as $$
begin
  perform auction_private.evaluate_seller_reputation(
    coalesce(new.seller_id,old.seller_id),'review_changed','Eligible review changed');
  return null;
end;
$$;

create function auction_private.on_seller_order_changed()
returns trigger language plpgsql set search_path = ''
as $$
declare
  target uuid;
begin
  if new.payment_source = 'provider' and new.status is distinct from old.status
    and ('completed' in (new.status,old.status) or new.status in ('refunded','disputed','cancelled')) then
    select seller_id into target from auction_private.auctions where id = new.auction_id;
    perform auction_private.evaluate_seller_reputation(target,
      case when new.status = 'completed' then 'sale_completed' else 'sale_reversed' end,
      'Provider order state changed');
  end if;
  return null;
end;
$$;

create function auction_private.on_sale_eligibility_changed()
returns trigger language plpgsql set search_path = ''
as $$
declare
  target uuid;
begin
  select seller_id into target from auction_private.auctions where id = new.auction_id;
  perform auction_private.evaluate_seller_reputation(target,
    case when new.excluded then 'sale_reversed' else 'reconciliation' end,
    'Privileged purchase eligibility decision');
  return null;
end;
$$;

create trigger sync_seller_reputation_on_order after update of status on auction_private.orders
  for each row execute function auction_private.on_seller_order_changed();
create trigger sync_seller_reputation_on_review after insert or update or delete on auction_private.seller_reviews
  for each row execute function auction_private.on_seller_review_changed();
create trigger sync_seller_reputation_on_sale_eligibility after insert on auction_private.sale_eligibility_events
  for each row execute function auction_private.on_sale_eligibility_changed();

create function public.set_seller_reputation_hold(target uuid, held boolean, note text)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  reason text := btrim(coalesce(note,''));
begin
  if not public.has_pilot_scope('manage_roles') or held is null or target is null or target = auth.uid()
    or char_length(reason) not between 1 and 1000 then return false; end if;
  perform auction_private.seller_reputation_lock(target);
  if not exists (select 1 from auth.users where id = target) then return false; end if;
  insert into auction_private.seller_reputation(user_id,risk_hold,policy_version)
  values (target,held,(select max(version) from auction_private.seller_verification_policies))
  on conflict (user_id) do update set risk_hold = excluded.risk_hold;
  perform auction_private.evaluate_seller_reputation(target,'admin_override',reason);
  return true;
end;
$$;

create function public.moderate_marketplace_trust(subject text, operation text, note text)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare
  target uuid;
begin
  if not public.has_pilot_scope('manage_roles') then return false; end if;
  if operation in ('hold_seller','clear_seller_hold') then
    select user_id into target from public.profiles where username = subject;
    return public.set_seller_reputation_hold(target,operation = 'hold_seller',note);
  end if;
  select id into target from auction_private.auctions where slug = subject;
  return public.moderate_seller_purchase(target,operation,note);
end;
$$;
revoke all on function public.moderate_marketplace_trust(text,text,text)
  from public, anon, authenticated, service_role;
grant execute on function public.moderate_marketplace_trust(text,text,text) to authenticated;

create function auction_private.reconcile_seller_reputation()
returns void language plpgsql set search_path = ''
as $$
declare
  target uuid;
begin
  for target in
    select user_id from auction_private.seller_reputation
    union
    select seller_id from auction_private.order_lifecycle_events where event_type = 'completed'
    order by 1
  loop
    perform auction_private.evaluate_seller_reputation(target,'reconciliation','Scheduled reconciliation');
  end loop;
end;
$$;

create function public.read_seller_reputation(target_username text default null, target_lot text default null)
returns table (completed_sales integer, review_count integer, average_stars numeric,
  verified boolean, reviews jsonb, progress jsonb)
language sql stable security definer set search_path = ''
as $$
  with owner as (
    select profile.user_id from public.profiles as profile
    join public.personal_stores as store on store.user_id = profile.user_id
    where profile.username = target_username and (store.is_public or profile.user_id = auth.uid())
    union
    select lot.seller_id from auction_private.saveable_auctions as lot where lot.slug = target_lot
  ), policy as (
    select * from auction_private.seller_verification_policies order by version desc limit 1
  )
  select coalesce(reputation.eligible_completed_sales,0),coalesce(reputation.eligible_reviews,0),
    reputation.eligible_star_sum::numeric / nullif(reputation.eligible_reviews,0),
    reputation.verified is true and not reputation.risk_hold and reputation.policy_version = policy.version
      and account.email_confirmed_at is not null,
    coalesce((
      select jsonb_agg(jsonb_build_object('id',recent.public_id,'stars',recent.stars,'body',recent.body,
        'date', (recent.created_at at time zone 'UTC')::date) order by recent.created_at desc, recent.auction_id)
      from (
        select review.public_id,review.stars,review.body,review.created_at,review.auction_id
        from auction_private.seller_reviews as review
        join auction_private.eligible_seller_sales as sale on sale.auction_id = review.auction_id
        where review.seller_id = owner.user_id and review.state = 'active'
        order by review.created_at desc, review.auction_id limit 10
      ) as recent
    ),'[]'::jsonb),
    case when owner.user_id = auth.uid() then jsonb_build_object(
      'min_sales',policy.min_completed_sales,'min_reviews',policy.min_eligible_reviews,
      'min_average',policy.min_average_stars) end
  from owner join auth.users as account on account.id = owner.user_id
  cross join policy
  left join auction_private.seller_reputation as reputation on reputation.user_id = owner.user_id;
$$;

revoke all on function auction_private.seller_reputation_lock(uuid),
  auction_private.evaluate_seller_reputation(uuid,text,text), auction_private.on_seller_review_changed(),
  auction_private.on_seller_order_changed(), auction_private.on_sale_eligibility_changed(),
  auction_private.reconcile_seller_reputation() from public, anon, authenticated, service_role;
revoke all on function public.set_seller_reputation_hold(uuid,boolean,text),
  public.read_seller_reputation(text,text) from public, anon, authenticated, service_role;
grant execute on function public.set_seller_reputation_hold(uuid,boolean,text) to authenticated;
grant execute on function public.read_seller_reputation(text,text) to anon, authenticated;

comment on table auction_private.seller_reputation is
  'Server-derived seller reputation. Simulated payments never qualify.';
-- Local embedded verification can run without the pg_cron extension.
do $$
begin
  if to_regnamespace('cron') is not null then
    perform cron.schedule('seller-reputation-reconcile', '42 * * * *',
      'select auction_private.reconcile_seller_reputation()');
  end if;
end;
$$;
