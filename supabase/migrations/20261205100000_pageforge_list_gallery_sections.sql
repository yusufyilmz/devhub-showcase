-- Structured list sections (feature grids, pricing, testimonials, stats, FAQ, social links, logos,
-- steps) and gallery sections that show approved site images with a lightbox.
create function private.pageforge_list_items_valid(items jsonb) returns boolean
language plpgsql immutable set search_path = '' as $$
declare item jsonb;
begin
  if jsonb_typeof(items) <> 'array' or jsonb_array_length(items) > 24 then return false; end if;
  for item in select value from jsonb_array_elements(items) loop
    if (jsonb_typeof(item) = 'object' and item - array['title','body','meta','url','icon','highlight'] = '{}'::jsonb
      and jsonb_typeof(item->'title') = 'string' and length(btrim(item->>'title')) between 1 and 120
      and (not item ? 'body' or (jsonb_typeof(item->'body') = 'string' and length(item->>'body') <= 600))
      and (not item ? 'meta' or (jsonb_typeof(item->'meta') = 'string' and length(item->>'meta') <= 120))
      and (not item ? 'highlight' or jsonb_typeof(item->'highlight') = 'boolean')
      and (not item ? 'icon' or item->>'icon' in (
        'instagram','tiktok','youtube','x','facebook','linkedin','github','whatsapp','telegram','spotify',
        'onlyfans','patreon','email','website','phone','calendar','shop','location','podcast','tip','star',
        'check','sparkles','zap','shield','heart','chart','clock','users','palette','code','camera','music'))
      and (not item ? 'url' or (jsonb_typeof(item->'url') = 'string' and length(item->>'url') <= 2000
        and item->>'url' ~ '^https://[^/?#@[:space:]]+([/?#]|$)'))) is not true then return false; end if;
  end loop;
  return true;
end;
$$;

create function private.pageforge_gallery_images_valid(images jsonb) returns boolean
language plpgsql immutable set search_path = '' as $$
declare image jsonb;
begin
  if jsonb_typeof(images) <> 'array' or jsonb_array_length(images) > 48 then return false; end if;
  for image in select value from jsonb_array_elements(images) loop
    if (jsonb_typeof(image) = 'object' and image - array['assetId','alt','caption'] = '{}'::jsonb
      and jsonb_typeof(image->'assetId') = 'string'
      and image->>'assetId' ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
      and jsonb_typeof(image->'alt') = 'string' and length(image->>'alt') <= 240
      and (not image ? 'caption' or (jsonb_typeof(image->'caption') = 'string' and length(image->>'caption') <= 300))) is not true
    then return false; end if;
  end loop;
  return true;
end;
$$;

-- Every site image a section shows: the hero image and gallery images.
create function private.pageforge_section_asset_ids(document jsonb) returns setof uuid
language sql immutable set search_path = '' as $$
  select (document#>>'{image,assetId}')::uuid where document ? 'image'
  union
  select (image->>'assetId')::uuid
  from jsonb_array_elements(case when jsonb_typeof(document->'images') = 'array' then document->'images' else '[]'::jsonb end) image
$$;

alter table public.site_sections drop constraint site_sections_document_check;
alter table public.site_sections add constraint site_sections_document_check check ((
  jsonb_typeof(document) = 'object' and document->'schemaVersion' = '1'::jsonb
  and (not document ? 'heading' or (jsonb_typeof(document->'heading') = 'string' and length(document->>'heading') between 1 and 120))
  and case document->>'kind'
    when 'text' then jsonb_typeof(document->'body') = 'string' and length(document->>'body') <= 12000
      and document - array['schemaVersion','kind','heading','body','menu'] = '{}'::jsonb
      and (not document ? 'menu' or private.pageforge_menu_valid(document->'menu'))
    when 'hero' then document ? 'heading'
      and (not document ? 'body' or (jsonb_typeof(document->'body') = 'string' and length(document->>'body') <= 3000))
      and (not document ? 'image' or (
        jsonb_typeof(document->'image') = 'object' and (document->'image') - array['assetId','alt'] = '{}'::jsonb
        and jsonb_typeof(document#>'{image,assetId}') = 'string'
        and jsonb_typeof(document#>'{image,alt}') = 'string' and length(document#>>'{image,alt}') <= 240
      ))
      and document - array['schemaVersion','kind','heading','body','image'] = '{}'::jsonb
    when 'cta' then jsonb_typeof(document->'label') = 'string' and length(document->>'label') between 1 and 120
      and case document#>>'{destination,type}'
        when 'page' then jsonb_typeof(document#>'{destination,pageId}') = 'string'
          and (document->'destination') - array['type','pageId'] = '{}'::jsonb
        when 'external' then jsonb_typeof(document#>'{destination,url}') = 'string'
          and length(document#>>'{destination,url}') <= 2000
          and document#>>'{destination,url}' ~ '^https://[^/?#@[:space:]]+([/?#]|$)'
          and (document->'destination') - array['type','url'] = '{}'::jsonb
        else false end
      and document - array['schemaVersion','kind','heading','label','destination'] = '{}'::jsonb
    when 'list' then private.pageforge_list_items_valid(document->'items')
      and (not document ? 'body' or (jsonb_typeof(document->'body') = 'string' and length(document->>'body') <= 3000))
      and document - array['schemaVersion','kind','heading','body','items'] = '{}'::jsonb
    when 'gallery' then private.pageforge_gallery_images_valid(document->'images')
      and (not document ? 'body' or (jsonb_typeof(document->'body') = 'string' and length(document->>'body') <= 3000))
      and document - array['schemaVersion','kind','heading','body','images'] = '{}'::jsonb
    else false end
) is true);

-- Placement validation accepts the list and gallery variants; the rest of save_site_page is unchanged.
create or replace function public.save_site_page(
  target_site uuid,
  target_page uuid,
  expected_revision integer,
  edit_request_id uuid,
  edit_request jsonb,
  next_document jsonb,
  next_sections jsonb
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  owner uuid := auth.uid();
  current_revision integer;
  previous public.site_page_revisions%rowtype;
begin
  if owner is null then
    raise exception 'Sign in to edit this page' using errcode = '42501';
  end if;

  perform 1 from public.sites where id = target_site and owner_id = owner and archived_at is null for share;
  if not found then
    raise exception 'Page not found' using errcode = 'P0002';
  end if;

  -- The page lock serializes writers and makes the replay check race-free.
  select page.revision into current_revision
  from public.site_pages page
  where page.id = target_page and page.site_id = target_site and page.owner_id = owner
    and page.archived_at is null
  for update of page;
  if not found then
    raise exception 'Page not found' using errcode = 'P0002';
  end if;

  select * into previous from public.site_page_revisions
  where page_id = target_page and request_id = edit_request_id;
  if found then
    if previous.request is distinct from edit_request or previous.revision - 1 is distinct from expected_revision then
      raise exception 'Request ID already used for a different edit' using errcode = '23505';
    end if;
    return jsonb_build_object('revision', previous.revision);
  end if;
  if current_revision is distinct from expected_revision then
    raise exception 'Page revision has changed' using errcode = '40001';
  end if;

  if (edit_request_id is not null
    and jsonb_typeof(edit_request) = 'object'
    and octet_length(edit_request::text) <= 300000
    and jsonb_typeof(next_document) = 'object'
    and next_document->'schemaVersion' = '1'::jsonb
    and next_document->>'layout' in ('flow', 'split-scroll', 'cover', 'gallery')
    and jsonb_typeof(next_document->'placements') = 'array'
    and jsonb_typeof(next_sections) = 'array'
    and octet_length(next_document::text) + octet_length(next_sections::text) <= 260000) is not true then
    raise exception 'Invalid page snapshot' using errcode = '22023';
  end if;

  if jsonb_array_length(next_sections) > 80
    or jsonb_array_length(next_document->'placements') <> jsonb_array_length(next_sections)
    or (select count(distinct value->>'id') from jsonb_array_elements(next_document->'placements'))
      <> jsonb_array_length(next_sections)
    or (select count(distinct value->>'sectionId') from jsonb_array_elements(next_document->'placements'))
      <> jsonb_array_length(next_sections)
    or (select count(distinct value->>'id') from jsonb_array_elements(next_sections))
      <> jsonb_array_length(next_sections)
    or exists (
      select 1 from jsonb_array_elements(next_document->'placements') placement
      left join jsonb_array_elements(next_sections) section on section->>'id' = placement->>'sectionId'
      where (section is not null
        and section - array['id','document'] = '{}'::jsonb
        and placement - array['id','sectionId','region','visible','presentation'] = '{}'::jsonb
        and (placement->'presentation') - array['variant','surface','width'] = '{}'::jsonb
        and jsonb_typeof(placement->'visible') = 'boolean'
        and (placement->>'id')::uuid::text = placement->>'id'
        and (placement->>'sectionId')::uuid::text = placement->>'sectionId'
        and placement#>>'{presentation,surface}' in ('plain','muted','card')
        and placement#>>'{presentation,width}' in ('contained','reading','bleed')
        and placement->>'region' in ('header', 'hero', 'main', 'aside', 'footer')
        and (placement->>'region' <> 'aside' or next_document->>'layout' = 'split-scroll')
        and case section#>>'{document,kind}'
          when 'text' then placement#>>'{presentation,variant}' = 'prose'
          when 'hero' then placement#>>'{presentation,variant}' in ('stacked','centered')
          when 'cta' then placement#>>'{presentation,variant}' in ('button','link')
          when 'list' then placement#>>'{presentation,variant}' in ('features','pricing','testimonials','stats','faq','links','logos','steps')
          when 'gallery' then placement#>>'{presentation,variant}' in ('grid','masonry','featured')
          else false end) is not true
    )
    or exists (
      select 1 from jsonb_array_elements(next_sections) section
      where section#>>'{document,destination,type}' = 'page' and not exists (
        select 1 from public.site_pages target
        where target.id = (section#>>'{document,destination,pageId}')::uuid
          and target.site_id = target_site and target.owner_id = owner and target.archived_at is null
      )
    ) then
    raise exception 'Invalid page placements or section references' using errcode = '22023';
  end if;

  delete from public.site_sections existing
  where existing.page_id = target_page and existing.site_id = target_site and existing.owner_id = owner
    and not exists (select 1 from jsonb_array_elements(next_sections) item where (item->>'id')::uuid = existing.id);

  insert into public.site_sections (id, site_id, page_id, owner_id, document)
  select (item->>'id')::uuid, target_site, target_page, owner, item->'document'
  from jsonb_array_elements(next_sections) item
  on conflict (id) do update set document = excluded.document
    where site_sections.page_id = target_page and site_sections.site_id = target_site
      and site_sections.owner_id = owner and site_sections.document is distinct from excluded.document;

  -- ON CONFLICT never moves someone else's section to this page.
  if (select count(*) from public.site_sections where page_id = target_page and site_id = target_site and owner_id = owner)
    <> jsonb_array_length(next_sections) then
    raise exception 'Section ID belongs to a different page' using errcode = '23505';
  end if;

  update public.site_pages set document = next_document, revision = current_revision + 1
  where id = target_page and site_id = target_site and owner_id = owner;
  insert into public.site_page_revisions (page_id, site_id, owner_id, revision, request_id, request, document, sections)
    values (target_page, target_site, owner, current_revision + 1, edit_request_id, edit_request, next_document, next_sections);

  return jsonb_build_object('revision', current_revision + 1);
end;
$$;

-- Gallery images pass the same approval gate and public-asset allowlist as hero images.
create or replace function private.pageforge_review(target_site uuid) returns jsonb
language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'handle', site.handle, 'settings', site.settings, 'active', site.active_release_id,
    'pages', draft.pages, 'unapprovedImages', images.unapproved, 'samples', sample.labels,
    'token', md5(jsonb_build_array(site.release_epoch, site.settings, draft.pages, images.unapproved, sample.labels)::text),
    'history', history.items
  )
  from public.sites site
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object(
      'id', page.id, 'slug', page.slug, 'revision', page.revision, 'title', page.document->>'title',
      'visible', exists (select 1 from jsonb_array_elements(page.document->'placements') entry where entry->'visible' = 'true'::jsonb)
    ) order by page.slug), '[]'::jsonb) pages
    from public.site_pages page where page.site_id = site.id and page.archived_at is null
  ) draft
  cross join lateral (
    select count(*) unapproved from public.site_pages page
    cross join lateral jsonb_array_elements(page.document->'placements') entry
    join public.site_sections section on section.id = (entry->>'sectionId')::uuid and section.page_id = page.id
    cross join lateral private.pageforge_section_asset_ids(section.document) used(asset_id)
    left join private.pageforge_assets asset on asset.id = used.asset_id
      and asset.site_id = site.id and asset.owner_id = site.owner_id
    where page.site_id = site.id and page.archived_at is null and entry->'visible' = 'true'::jsonb
      and (asset.approved_at is null or asset.revoked_at is not null)
  ) images
  cross join lateral (
    select coalesce(jsonb_agg(page.document->>'title' order by page.slug, section.id), '[]'::jsonb) labels
    from private.pageforge_samples sample
    join public.site_sections section on section.id = sample.section_id and section.document = sample.original
    join public.site_pages page on page.id = section.page_id and page.archived_at is null
    where section.site_id = site.id and exists (
      select 1 from jsonb_array_elements(page.document->'placements') entry
      where entry->>'sectionId' = section.id::text and entry->'visible' = 'true'::jsonb
    )
  ) sample
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object('id', id, 'createdAt', created_at, 'number', generation)
      order by generation desc), '[]'::jsonb) items
    from (select id, created_at, generation from private.pageforge_releases where site_id = site.id order by generation desc limit 20) recent
  ) history
  where site.id = target_site and site.owner_id = auth.uid() and site.archived_at is null
$$;

create or replace function private.pageforge_publish(target_site uuid, owner uuid, next_epoch integer, review jsonb) returns uuid
language plpgsql set search_path = '' as $$
declare
  release uuid;
  home uuid := (review#>>'{settings,homePageId}')::uuid;
begin
  if not exists (select 1 from jsonb_array_elements(review->'pages') page
    where page->>'id' = home::text and page->'visible' = 'true'::jsonb) then
    raise exception 'Add a visible section to the homepage' using errcode = '22023';
  end if;
  if (review->>'unapprovedImages')::integer > 0 then
    raise exception 'Approve or remove visible images before publishing' using errcode = '22023';
  end if;

  if exists (
    select 1 from public.site_pages page join private.pageforge_path_claims claim
    on claim.site_id = target_site and claim.path = page.slug and claim.page_id <> page.id
    where page.site_id = target_site and page.archived_at is null and page.id <> home
  ) then raise exception 'A slug is reserved by an earlier release' using errcode = '23505'; end if;

  insert into private.pageforge_releases(site_id, owner_id, settings, generation)
    values (target_site, owner, review->'settings', next_epoch) returning id into release;

  insert into private.pageforge_release_pages(release_id, page_id, path, content)
  select release, page.id, case when page.id = home then '' else page.slug end,
    jsonb_build_object('document', jsonb_set(page.document, '{placements}', projected.placements),
                       'sections', projected.sections)
  from public.site_pages page
  cross join lateral (
    select coalesce(jsonb_agg(item.entry order by item.position), '[]'::jsonb) placements,
           coalesce(jsonb_agg(jsonb_build_object('id', section.id, 'document', section.document)
             order by item.position), '[]'::jsonb) sections
    from jsonb_array_elements(page.document->'placements') with ordinality item(entry, position)
    join public.site_sections section on section.id = (item.entry->>'sectionId')::uuid
      and section.page_id = page.id and section.site_id = target_site and section.owner_id = owner
    where item.entry->'visible' = 'true'::jsonb
  ) projected
  where page.site_id = target_site and page.owner_id = owner and page.archived_at is null;

  insert into private.pageforge_release_assets(release_id, asset_id)
  select distinct release, used.asset_id
  from private.pageforge_release_pages page
  cross join lateral jsonb_array_elements(page.content->'sections') section
  cross join lateral private.pageforge_section_asset_ids(section->'document') used(asset_id)
  where page.release_id = release;

  insert into private.pageforge_path_claims(site_id, path, page_id)
  select target_site, path, page_id from private.pageforge_release_pages
  where release_id = release and path <> '' on conflict (site_id, path) do nothing;
  return release;
end;
$$;
