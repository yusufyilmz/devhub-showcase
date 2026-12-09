create function public.has_pilot_scope(required_scope text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from auth.users as account
    where account.id = (select auth.uid())
      and account.email_confirmed_at is not null
      and case required_scope
        when 'review_sellers' then account.raw_app_meta_data ->> 'mezatonline_role' in ('admin', 'moderator')
        when 'manage_roles' then account.raw_app_meta_data ->> 'mezatonline_role' = 'admin'
        else false
      end
  );
$$;

revoke all on function public.has_pilot_scope(text) from public, anon, authenticated;
grant execute on function public.has_pilot_scope(text) to authenticated;

grant update (status) on table public.seller_applications to authenticated;

create policy "Review seller applications" on public.seller_applications
  for select to authenticated using ((select public.has_pilot_scope('review_sellers')));

create policy "Decide pending seller applications" on public.seller_applications
  for update to authenticated
  using (
    status = 'pending'
    and applicant_id <> (select auth.uid())
    and (select public.has_pilot_scope('review_sellers'))
  )
  with check (
    status in ('verified', 'rejected')
    and applicant_id <> (select auth.uid())
    and (select public.has_pilot_scope('review_sellers'))
  );
