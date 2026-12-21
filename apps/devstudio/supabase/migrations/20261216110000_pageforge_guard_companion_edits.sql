-- save_site_page holds the site and page locks until the revision is recorded.
-- A first builder save takes the conflicting site lock. If it committed first,
-- abort the entire companion edit, including the section changes.
create function private.pageforge_guard_companion_edit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if public.pageforge_read_builder_record(new.site_id, new.page_id, 'page') is not null then
    raise exception 'Page design changed' using errcode = '40001';
  end if;
  return new;
end;
$$;
revoke all on function private.pageforge_guard_companion_edit() from public, anon, authenticated;

create trigger pageforge_guard_companion_edit before insert on public.site_page_revisions
  for each row when (new.request->>'source' = 'companion')
  execute function private.pageforge_guard_companion_edit();

-- Rename and archive use the reviewed RPC instead of creating an edit revision.
create or replace function public.reviewed_site_page_change(
  target_site uuid, target_page uuid, operation text, expected_revision integer,
  page_title text default null, page_slug text default null
) returns uuid language plpgsql security definer set search_path = '' as $$
begin
  if operation is null or operation not in ('rename', 'archive') then
    raise exception 'Invalid operation' using errcode = '22023';
  end if;
  perform 1 from public.sites where id = target_site and owner_id = auth.uid()
    and archived_at is null for update;
  if not found then raise exception 'Site not found' using errcode = 'P0002'; end if;
  perform 1 from public.site_pages where id = target_page and site_id = target_site
    and owner_id = auth.uid() and archived_at is null and revision = expected_revision for update;
  if not found then raise exception 'Page changed' using errcode = '40001'; end if;
  if public.pageforge_read_builder_record(target_site, target_page, 'page') is not null then
    raise exception 'Page design changed' using errcode = '40001';
  end if;
  return public.manage_site_page(target_site, operation, target_page, page_title, page_slug);
end;
$$;
