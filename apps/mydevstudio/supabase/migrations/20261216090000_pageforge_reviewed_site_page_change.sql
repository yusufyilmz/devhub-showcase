-- Preserve the preview revision between checking it and the existing owner-only operation.
create function public.reviewed_site_page_change(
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
  return public.manage_site_page(target_site, operation, target_page, page_title, page_slug);
end;
$$;
revoke all on function public.reviewed_site_page_change(uuid, uuid, text, integer, text, text)
  from public, anon, authenticated;
grant execute on function public.reviewed_site_page_change(uuid, uuid, text, integer, text, text)
  to authenticated;
