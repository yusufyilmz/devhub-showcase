-- Public bucket for portfolio hero photos. Anyone can read (published portfolios link to these
-- files directly); only the owner can write, and only into their own "<user id>/" folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('profile-hero', 'profile-hero', true, 2097152, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "profile hero images are readable" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'profile-hero');

create policy "owners upload profile hero images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'profile-hero' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "owners replace profile hero images" on storage.objects
  for update to authenticated
  using (bucket_id = 'profile-hero' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'profile-hero' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "owners delete profile hero images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'profile-hero' and (storage.foldername(name))[1] = (select auth.uid())::text);
