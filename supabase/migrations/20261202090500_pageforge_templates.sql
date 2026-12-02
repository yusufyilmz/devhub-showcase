-- A shared outer limit for the private pilot. Subscription-specific allocation is separate.
create function private.pageforge_check_site_count() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended(new.owner_id::text, 913));
  if (select count(*) from public.sites where owner_id = new.owner_id and archived_at is null) >= 3 then
    raise exception 'Site capacity reached' using errcode = '22023';
  end if;
  return new;
end;
$$;
revoke all on function private.pageforge_check_site_count() from public, anon, authenticated;
create trigger pageforge_check_site_count before insert on public.sites
  for each row execute function private.pageforge_check_site_count();

create function public.pageforge_apply_template(
  template_key text, target_handle text, site_settings jsonb, template_pages jsonb, target_site uuid default null
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  acting_owner uuid := auth.uid();
  site public.sites%rowtype;
  new_site uuid;
  included_page jsonb;
  page_id uuid;
  homepage uuid;
  first_page uuid;
begin
  if acting_owner is null then
    raise exception 'Sign in to apply a template' using errcode = '42501';
  end if;
  if (template_key ~ '^[a-z0-9-]+@[1-9][0-9]*$' and length(template_key) <= 80
    and jsonb_typeof(template_pages) = 'array' and octet_length(template_pages::text) <= 1000000) is not true then
    raise exception 'Invalid template selection' using errcode = '22023';
  end if;
  if jsonb_array_length(template_pages) not between 1 and 50 then
    raise exception 'Choose at least one page' using errcode = '22023';
  end if;

  first_page := (template_pages#>>'{0,id}')::uuid;
  if target_site is null then
    insert into public.sites(owner_id, handle, settings) values (
      acting_owner, target_handle, site_settings || '{"homePageId":null,"navigation":[]}'::jsonb
    ) returning id into new_site;
  else
    new_site := target_site;
  end if;
  site := private.lock_pageforge_site(new_site);
  if (select count(*) from public.site_pages where site_id = new_site and archived_at is null)
    + jsonb_array_length(template_pages) > 50 then
    raise exception 'Page capacity reached' using errcode = '22023';
  end if;

  for included_page in select value from jsonb_array_elements(template_pages)
  loop
    insert into public.site_pages(id, site_id, owner_id, slug, document)
    values ((included_page->>'id')::uuid, new_site, acting_owner, included_page->>'slug',
      jsonb_set(included_page->'document', '{placements}', '[]'::jsonb));
  end loop;

  if target_site is null then
    homepage := (site_settings->>'homePageId')::uuid;
    if homepage is null then raise exception 'Select a template homepage' using errcode = '22023'; end if;
    update public.sites set settings = site_settings where id = new_site;
  elsif site.settings->'homePageId' = 'null'::jsonb then
    update public.sites set settings = site.settings || jsonb_build_object(
      'homePageId', first_page, 'navigation', jsonb_build_array(first_page)
    ) where id = new_site;
  end if;

  for included_page in select value from jsonb_array_elements(template_pages)
  loop
    page_id := (included_page->>'id')::uuid;
    if exists (
      select 1 from jsonb_array_elements(included_page->'sections') section
      where section#>'{document,image}' is not null and not exists (
        select 1 from private.pageforge_assets asset
        where asset.id = (section#>>'{document,image,assetId}')::uuid and asset.site_id = new_site
          and asset.owner_id = acting_owner and asset.approved_at is not null and asset.revoked_at is null
      )
    ) then raise exception 'Template image is unavailable to this site' using errcode = '22023'; end if;
    perform public.save_site_page(new_site, page_id, 1, gen_random_uuid(),
      jsonb_build_object('template', template_key), included_page->'document', included_page->'sections');
    insert into private.pageforge_samples(section_id, original)
    select (section->>'id')::uuid, section->'document' from jsonb_array_elements(included_page->'sections') section;
  end loop;
  return new_site;
end;
$$;
revoke all on function public.pageforge_apply_template(text, text, jsonb, jsonb, uuid) from public, anon, authenticated;
grant execute on function public.pageforge_apply_template(text, text, jsonb, jsonb, uuid) to authenticated;
