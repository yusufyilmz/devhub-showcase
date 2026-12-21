-- A private draft does not reserve a public handle until the owner claims one.
alter table public.sites alter column handle drop not null;
grant update (handle) on public.sites to authenticated;

create or replace function private.claim_site_handle() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.handle is null then return new; end if;
  insert into private.handle_claims (handle, kind, owner_id, target_id)
    values (new.handle, 'site', new.owner_id, new.id::text)
  on conflict (handle) do update set owner_id = excluded.owner_id
    where handle_claims.kind = 'site' and handle_claims.target_id = excluded.target_id;
  if not found then
    raise exception 'Handle is already claimed' using errcode = '23505';
  end if;
  return new;
end $$;

create function private.pageforge_guard_site_handle() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.active_release_id is not null and new.handle is null then
    raise exception 'Claim a public handle before publishing' using errcode = '22023';
  end if;
  if old.handle is distinct from new.handle then
    if old.handle is not null and new.handle is null then
      raise exception 'Choose a replacement handle' using errcode = '22023';
    end if;
    new.release_epoch := old.release_epoch + 1;
  end if;
  return new;
end $$;

create trigger pageforge_guard_site_handle before update of handle, active_release_id on public.sites
  for each row execute function private.pageforge_guard_site_handle();

create function private.pageforge_site_for_handle(target_handle text) returns uuid
language sql stable set search_path = '' as $$
  select target_id::uuid from private.handle_claims
  where handle = target_handle and kind = 'site'
$$;

revoke all on function private.pageforge_site_for_handle(text) from public, anon, authenticated;

create or replace function public.pageforge_allocate(request_id uuid, operation text, input jsonb, template_draft jsonb default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  signature text := md5(jsonb_build_array(operation, input)::text);
  prior private.pageforge_allocations%rowtype;
  allocated uuid;
  draft_site uuid;
  draft_slug text;
begin
  if actor is null then raise exception 'Sign in before allocating a resource' using errcode = '42501'; end if;
  if request_id is null then raise exception 'Missing request ID' using errcode = '22023'; end if;
  perform pg_advisory_xact_lock(hashtextextended(actor::text || ':' || request_id::text, 916));
  select * into prior from private.pageforge_allocations entry
    where entry.owner_id = actor and entry.request_id = pageforge_allocate.request_id;
  if found then
    if prior.signature <> signature then
      raise exception 'Request ID already used for another allocation' using errcode = '23505';
    end if;
    return prior.result;
  end if;

  case operation
    when 'site' then
      insert into public.sites(owner_id, handle, settings) values (actor, input->>'handle', input->'settings') returning id into allocated;
    when 'first-page' then
      insert into public.sites(owner_id, settings)
        values (actor, input->'settings') returning id into draft_site;
      allocated := public.manage_site_page(draft_site, 'create', null, input->>'title', input->>'slug');
    when 'titled-page' then
      draft_site := (input->>'site')::uuid;
      perform private.lock_pageforge_site(draft_site);
      draft_slug := input->>'slug';
      if exists (select 1 from public.site_pages where site_id = draft_site and slug = draft_slug)
        or exists (select 1 from private.pageforge_collections where site_id = draft_site and slug = draft_slug)
        or exists (select 1 from private.pageforge_path_claims where site_id = draft_site and path = draft_slug)
      then draft_slug := left(draft_slug, 52) || '-' || left(request_id::text, 8); end if;
      allocated := public.manage_site_page(draft_site, 'create', null, input->>'title', draft_slug);
    when 'create', 'duplicate' then
      allocated := public.manage_site_page((input->>'site')::uuid, operation, (input->>'page')::uuid, input->>'title', input->>'slug');
    when 'template' then
      allocated := public.pageforge_apply_template(input->>'key', input->>'handle',
        template_draft->'settings', template_draft->'pages', (input->>'site')::uuid);
    when 'image' then
      allocated := public.pageforge_upload_asset((input->>'site')::uuid, input->>'label', input->>'png');
    else raise exception 'Unknown allocation operation' using errcode = '22023';
  end case;
  insert into private.pageforge_allocations values (actor, request_id, signature, allocated);
  return allocated;
end;
$$;
