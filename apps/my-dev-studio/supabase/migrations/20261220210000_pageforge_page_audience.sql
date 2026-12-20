-- Only an explicit opt-in can add a new page to a release. Retain the access
-- already granted by the active snapshot, without rewriting historical releases.
create table private.pageforge_page_audiences (
  page_id uuid primary key,
  site_id uuid not null,
  owner_id uuid not null,
  audience text not null check (audience in ('private','public')),
  revision bigint not null default 1,
  foreign key (page_id,site_id,owner_id) references public.site_pages(id,site_id,owner_id) on delete cascade
);
alter table private.pageforge_page_audiences enable row level security;
revoke all on private.pageforge_page_audiences from public, anon, authenticated;
insert into private.pageforge_page_audiences(page_id,site_id,owner_id,audience)
  select p.id,p.site_id,p.owner_id,'public' from public.sites s
  join private.pageforge_release_pages live on live.release_id=s.active_release_id
  join public.site_pages p on p.site_id=s.id and p.owner_id=s.owner_id and p.id=live.page_id;

create trigger pageforge_audience_write_gate before insert or update on private.pageforge_page_audiences
  for each row execute function private.pageforge_check_draft_writes();

-- A translated page also needs its source. Otherwise its stored slug could
-- turn into a standalone public path as soon as the source became private.
create function private.pageforge_public_draft_ids(target_site uuid) returns uuid[]
language sql stable set search_path = '' as $$
  with allowed as materialized (
    select p.id from public.site_pages p join private.pageforge_page_audiences a
      on a.page_id=p.id and a.site_id=p.site_id and a.owner_id=p.owner_id
    where p.site_id=target_site and p.archived_at is null and a.audience='public'
  )
  select array(select id from allowed p where not exists (
    select from public.sites s cross join lateral jsonb_array_elements(s.settings->'translations') t
    where s.id=target_site and t->>'pageId'=p.id::text
      and not exists(select from allowed source where source.id::text=t->>'sourcePageId')
  ))
$$;
revoke all on function private.pageforge_public_draft_ids(uuid) from public,anon,authenticated;

create or replace function private.pageforge_review(target_site uuid) returns jsonb
language sql stable set search_path = '' as $$
  with eligible as materialized (select private.pageforge_public_draft_ids(target_site) ids),
  pages as materialized (
    select p.*,p.id=any(e.ids) included,coalesce(a.audience,'private') audience,
      coalesce(a.revision,0) audience_revision,
      exists (select from jsonb_path_query(p.content,'$.**.pageId') ref
        where not ((ref#>>'{}')::uuid=any(e.ids))) unavailable_links
    from private.pageforge_review_pages(target_site) p cross join eligible e
    left join private.pageforge_page_audiences a on a.page_id=p.id and a.site_id=target_site and a.owner_id=auth.uid()
  )
  select jsonb_build_object(
    'handle', site.handle, 'settings', site.settings, 'active', site.active_release_id,
    'pages', draft.pages, 'unapprovedImages', images.unapproved, 'samples', sample.labels,
    'token', md5(jsonb_build_array(site.release_epoch,site.handle,site.settings,draft.pages,images.unapproved,sample.labels)::text),
    'history', history.items, 'livePages', live.items, 'liveTranslations', coalesce(current_release.settings->'translations','[]'::jsonb)
  )
  from public.sites site
  left join private.pageforge_releases current_release on current_release.id=site.active_release_id
    and current_release.site_id=site.id and current_release.owner_id=site.owner_id
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object(
      'id', p.id,'slug',p.slug,'revision',p.revision,'builderRevision',p.builder_revision,'stale',p.stale,
      'title',p.content#>>'{document,title}','visible',jsonb_array_length(p.content->'sections')>0,
      'audience',p.audience,'included',p.included,'audienceRevision',p.audience_revision,
      'unavailableLinks',p.included and p.unavailable_links,
      'liveAudience',case when saved.page_id is null then 'private' else 'public' end
    ) order by p.slug),'[]'::jsonb) pages from pages p
    left join private.pageforge_release_pages saved on saved.release_id=current_release.id and saved.page_id=p.id
  ) draft
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object('id',r.id,'path',r.path,'title',r.title,
      'changed',p.content is distinct from saved.content) order by r.path),'[]'::jsonb) items
    from private.pageforge_release_routes(current_release.id) r
    join private.pageforge_release_pages saved on saved.release_id=current_release.id and saved.page_id=r.id
    left join pages p on p.id=r.id
  ) live
  cross join lateral (
    select count(*) unapproved from pages p
    cross join lateral private.pageforge_section_asset_ids(p.content) used(asset_id)
    left join private.pageforge_assets asset on asset.id=used.asset_id
      and asset.site_id=site.id and asset.owner_id=site.owner_id
    where p.included and (asset.approved_at is null or asset.revoked_at is not null)
  ) images
  cross join lateral (
    select coalesce(jsonb_agg(p.content#>>'{document,title}' order by p.slug,s.section_id),'[]'::jsonb) labels
    from pages p cross join lateral jsonb_array_elements(p.content->'sections') item
    join private.pageforge_samples s on s.section_id::text=item->>'id' and s.original=item->'document'
    where p.included
  ) sample
  cross join lateral (
    select coalesce(jsonb_agg(jsonb_build_object('id', id, 'createdAt', created_at, 'number', generation)
      order by generation desc), '[]'::jsonb) items
    from (select id, created_at, generation from private.pageforge_releases where site_id = site.id order by generation desc limit 20) recent
  ) history
  where site.id = target_site and site.owner_id = auth.uid() and site.archived_at is null
$$;

create function public.pageforge_set_page_audience(
  target_site uuid, target_page uuid, page_audience text, review_token text
) returns boolean language plpgsql security definer set search_path = '' as $$
begin
  perform private.lock_pageforge_site(target_site);
  if not exists (select from public.site_pages p where p.id=target_page and p.site_id=target_site
      and p.owner_id=auth.uid() and p.archived_at is null) then
    raise exception 'Page unavailable' using errcode='P0002';
  end if;
  if page_audience is null or page_audience not in ('public','private') then
    raise exception 'Invalid audience' using errcode='22023';
  end if;
  if review_token is null or private.pageforge_review(target_site)->>'token' is distinct from review_token then
    raise exception 'Review changed' using errcode='40001';
  end if;
  insert into private.pageforge_page_audiences as a (site_id,page_id,owner_id,audience)
    values (target_site,target_page,auth.uid(),page_audience)
    on conflict(page_id) do update set audience=excluded.audience,revision=a.revision+1
    where a.audience is distinct from excluded.audience;
  return true;
end $$;
revoke all on function public.pageforge_set_page_audience(uuid,uuid,text,text) from public,anon,authenticated;
grant execute on function public.pageforge_set_page_audience(uuid,uuid,text,text) to authenticated;

-- Use the same eligibility rule in review and the immutable collection snapshot.
create or replace function public.pageforge_release_review(target_site uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  -- Only expose aliases and entry state to the active site's owner. Compare
  -- complete documents here so private draft text never leaves this review.
  select private.pageforge_review(target_site) || jsonb_build_object(
    'collections', coalesce((
      select jsonb_agg(jsonb_build_object('slug', item.slug, 'title', item.title, 'published', (
        select count(*) from private.pageforge_entries entry where entry.site_id = item.site_id
          and entry.collection = item.slug and entry.document->>'status' = 'published'
      )) order by item.slug)
      from private.pageforge_collections item where item.site_id = site.id and item.owner_id = site.owner_id
        and (cardinality(item.page_ids)=0 or item.page_ids && private.pageforge_public_draft_ids(site.id))
    ), '[]'::jsonb),
    'earlierHandles', coalesce((
      select jsonb_agg(claim.handle order by claim.handle) from private.handle_claims claim
      where claim.kind='site' and claim.owner_id=site.owner_id and claim.target_id=site.id::text
        and claim.handle is distinct from site.handle
    ), '[]'::jsonb),
    'liveCollections', coalesce((
      select jsonb_agg(jsonb_build_object('slug', item.slug, 'entries', coalesce((
        select jsonb_agg(jsonb_build_object('slug', live.slug,
          'changed', (draft.document - 'status') is distinct from live.document) order by live.slug)
        from private.pageforge_release_entries live
        left join private.pageforge_entries draft on draft.site_id=site.id
          and draft.collection=live.collection and draft.slug=live.slug
        where live.release_id=item.release_id and live.collection=item.slug
      ), '[]'::jsonb)) order by item.slug)
      from private.pageforge_release_collections item
      join private.pageforge_releases release on release.id=item.release_id
        and release.site_id=site.id and release.owner_id=site.owner_id
      where item.release_id=site.active_release_id
    ), '[]'::jsonb)
  )
  from public.sites site where site.id=target_site and site.owner_id=auth.uid() and site.archived_at is null
$$;

-- An unbound collection has its own public catalog. Never convert a collection
-- scoped exclusively to private pages into an unbound catalog.
create or replace function private.pageforge_snapshot_collections() returns trigger
language plpgsql set search_path = '' as $$
declare included uuid[] := private.pageforge_public_draft_ids(new.site_id);
begin
  insert into private.pageforge_release_collections(release_id, slug, kind, title, page_ids)
    select new.id, slug, kind, title, array(select id from unnest(page_ids) id where id=any(included))
    from private.pageforge_collections where site_id=new.site_id
      and (cardinality(page_ids)=0 or page_ids && included);
  insert into private.pageforge_release_entries(release_id, collection, slug, document)
    select new.id, e.collection, e.slug, e.document - 'status' from private.pageforge_entries e
    join private.pageforge_release_collections c on c.release_id=new.id and c.slug=e.collection
    where e.site_id=new.site_id and e.document->>'status'='published';
  return new;
end $$;

-- Existing restore checks still cover asset approvals, missing pages and stale
-- reviews. Also reject snapshots that would re-expose a restricted page.
create function private.pageforge_check_release_audience() returns trigger
language plpgsql set search_path = '' as $$
declare included uuid[];
begin
  if new.active_release_id is not null then
    included := private.pageforge_public_draft_ids(new.id);
    if exists (select from private.pageforge_release_pages p where p.release_id=new.active_release_id
      and not (p.page_id=any(included))) then
      raise exception 'Release includes a private page' using errcode='22023';
    end if;
  end if;
  return new;
end $$;
revoke all on function private.pageforge_check_release_audience() from public,anon,authenticated;
create trigger pageforge_check_release_audience before update of active_release_id on public.sites
  for each row execute function private.pageforge_check_release_audience();

create or replace function private.pageforge_publish(target_site uuid, owner uuid, next_epoch integer, review jsonb) returns uuid
language plpgsql set search_path = '' as $$
declare
  release uuid;
  included uuid[] := private.pageforge_public_draft_ids(target_site);
  settings jsonb := review->'settings';
  home uuid := (review#>>'{settings,homePageId}')::uuid;
begin
  if not exists (select 1 from jsonb_array_elements(review->'pages') page
    where page->>'id' = home::text and home=any(included) and page->'visible' = 'true'::jsonb) then
    raise exception 'Add a visible section to the homepage' using errcode = '22023';
  end if;
  if (review->>'unapprovedImages')::integer > 0 then
    raise exception 'Approve or remove visible images before publishing' using errcode = '22023';
  end if;

  if exists (
    select 1 from public.site_pages page join private.pageforge_path_claims claim
    on claim.site_id = target_site and claim.path = page.slug and claim.page_id <> page.id
    where page.site_id = target_site and page.id=any(included) and page.archived_at is null and page.id <> home
  ) then raise exception 'A slug is reserved by an earlier release' using errcode = '23505'; end if;

  -- Keep the author's independent menu and translation choices in the draft.
  settings := jsonb_set(settings,'{navigation}',coalesce((
    select jsonb_agg(item order by pos) from jsonb_array_elements_text(settings->'navigation') with ordinality t(item,pos)
    where item::uuid=any(included)
  ),'[]'::jsonb));
  if settings ? 'translations' then
    settings := jsonb_set(settings,'{translations}',coalesce((
      select jsonb_agg(item order by pos) from jsonb_array_elements(settings->'translations') with ordinality t(item,pos)
      where (item->>'pageId')::uuid=any(included) and (item->>'sourcePageId')::uuid=any(included)
    ),'[]'::jsonb));
  end if;
  insert into private.pageforge_releases(site_id, owner_id, settings, generation)
    values (target_site, owner, settings, next_epoch) returning id into release;

  if exists (select from private.pageforge_review_pages(target_site) p where p.id=any(included) and p.stale) then
    raise exception 'Source page changed' using errcode='40001';
  end if;
  insert into private.pageforge_release_pages(release_id,page_id,path,content)
  select release,p.id,case when p.id=home then '' else p.slug end,p.content
  from private.pageforge_review_pages(target_site) p where p.id=any(included);

  if exists (select from private.pageforge_release_pages p
    cross join lateral jsonb_path_query(p.content,'$.**.pageId') ref
    where p.release_id=release and not exists(select from private.pageforge_release_pages dest
      where dest.release_id=release and dest.page_id::text=ref#>>'{}')) then
    raise exception 'Unavailable page link' using errcode='22023';
  end if;
  -- Filtering a disabled group can orphan a visible action in the same section.
  if exists (select from private.pageforge_release_pages p
    cross join lateral jsonb_array_elements(p.content->'sections') section
    cross join lateral jsonb_path_query(section,'$.**.nodeId') target
    where p.release_id=release and not exists (
      with recursive nodes(node) as (
        select value from jsonb_array_elements(section#>'{document,content}')
        union all
        select child.value from nodes
        cross join lateral jsonb_array_elements(nodes.node->'children') child
      )
      select from nodes where node->'id'=target
    )) then
    raise exception 'Unavailable section link' using errcode='22023';
  end if;
  insert into private.pageforge_release_assets(release_id,asset_id)
  select distinct release,used.asset_id from private.pageforge_release_pages p
  cross join lateral private.pageforge_section_asset_ids(p.content) used(asset_id)
  where p.release_id=release;

  insert into private.pageforge_path_claims(site_id, path, page_id)
  select target_site, path, page_id from private.pageforge_release_pages
  where release_id = release and path <> '' on conflict (site_id, path) do nothing;
  return release;
end;
$$;
