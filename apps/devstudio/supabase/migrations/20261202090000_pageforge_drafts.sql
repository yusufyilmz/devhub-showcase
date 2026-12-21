-- PageForge drafts are separate from portfolio and public release data.
create table public.sites (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  handle text not null unique check (length(handle) between 3 and 50 and handle ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  settings jsonb not null check ((
    jsonb_typeof(settings) = 'object' and settings->'schemaVersion' = '1'::jsonb
    and jsonb_typeof(settings->'title') = 'string' and length(settings->>'title') between 1 and 120
    and settings->>'theme' in ('system', 'light', 'dark')
    and jsonb_typeof(settings->'homePageId') in ('null', 'string')
    and jsonb_typeof(settings->'navigation') = 'array'
    and (not settings ? 'footer' or (jsonb_typeof(settings->'footer') = 'string' and length(settings->>'footer') <= 300))
    and (not settings ? 'language' or (length(settings->>'language') <= 35 and settings->>'language' ~ '^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$'))
    and settings - array['schemaVersion','title','theme','language','homePageId','navigation','footer'] = '{}'::jsonb
  ) is true),
  archived_at timestamptz,
  unique (id, owner_id)
);

create table public.site_pages (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null,
  owner_id uuid not null default auth.uid(),
  slug text not null check (length(slug) between 1 and 64 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  document jsonb not null check ((
    jsonb_typeof(document) = 'object' and document->'schemaVersion' = '1'::jsonb
    and jsonb_typeof(document->'title') = 'string' and length(document->>'title') between 1 and 120
    and document->>'layout' in ('flow', 'split-scroll')
    and jsonb_typeof(document->'placements') = 'array'
    and (not document ? 'seo' or (
      jsonb_typeof(document->'seo') = 'object'
      and (document->'seo') - array['title','description'] = '{}'::jsonb
      and (not (document->'seo') ? 'title' or (jsonb_typeof(document#>'{seo,title}') = 'string' and length(document#>>'{seo,title}') between 1 and 120))
      and (not (document->'seo') ? 'description' or (jsonb_typeof(document#>'{seo,description}') = 'string' and length(document#>>'{seo,description}') <= 300))
    ))
    and document - array['schemaVersion','title','layout','placements','seo'] = '{}'::jsonb
  ) is true),
  revision integer not null default 1 check (revision > 0),
  archived_at timestamptz,
  unique (site_id, slug),
  unique (id, site_id, owner_id),
  foreign key (site_id, owner_id) references public.sites(id, owner_id) on delete cascade
);

create table public.site_sections (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null,
  page_id uuid not null,
  owner_id uuid not null default auth.uid(),
  document jsonb not null check ((
    jsonb_typeof(document) = 'object' and document->'schemaVersion' = '1'::jsonb
    and (not document ? 'heading' or (jsonb_typeof(document->'heading') = 'string' and length(document->>'heading') between 1 and 120))
    and case document->>'kind'
      when 'text' then jsonb_typeof(document->'body') = 'string' and length(document->>'body') <= 12000
        and document - array['schemaVersion','kind','heading','body'] = '{}'::jsonb
      when 'hero' then document ? 'heading'
        and (not document ? 'body' or (jsonb_typeof(document->'body') = 'string' and length(document->>'body') <= 3000))
        and document - array['schemaVersion','kind','heading','body'] = '{}'::jsonb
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
      else false end
  ) is true),
  foreign key (page_id, site_id, owner_id) references public.site_pages(id, site_id, owner_id) on delete cascade
);

create index sites_owner_idx on public.sites(owner_id);
create index site_pages_owner_site_idx on public.site_pages(owner_id, site_id);
create index site_sections_owner_site_page_idx on public.site_sections(owner_id, site_id, page_id);
create index site_sections_page_parent_idx on public.site_sections(page_id, site_id, owner_id);

alter table public.sites enable row level security;
alter table public.site_pages enable row level security;
alter table public.site_sections enable row level security;

create policy sites_owner on public.sites to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy site_pages_owner on public.site_pages to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy site_sections_owner on public.site_sections to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

revoke all on public.sites, public.site_pages, public.site_sections from public, anon, authenticated;
grant select on public.sites, public.site_pages, public.site_sections to authenticated;
grant insert (id, owner_id, handle, settings), update (settings) on public.sites to authenticated;
grant insert (id, site_id, owner_id, slug, document), update (slug) on public.site_pages to authenticated;

create policy site_pages_start_empty on public.site_pages as restrictive for insert to authenticated
  with check ((document->'placements' = '[]'::jsonb) is true);

-- Validate relational references carried inside site settings, even for writes made through PostgREST.
create function private.check_pageforge_site_settings() returns trigger
language plpgsql set search_path = '' as $$
declare
  page_ids jsonb := new.settings->'navigation';
  home jsonb := new.settings->'homePageId';
begin
  if jsonb_typeof(page_ids) <> 'array' then
    raise exception 'Invalid site navigation' using errcode = '22023';
  end if;
  if jsonb_array_length(page_ids) > 50 or
    (select count(distinct value) from jsonb_array_elements(page_ids)) <> jsonb_array_length(page_ids) then
    raise exception 'Invalid site navigation' using errcode = '22023';
  end if;
  if home <> 'null'::jsonb then page_ids := page_ids || jsonb_build_array(home); end if;
  if exists (
    select 1 from jsonb_array_elements_text(page_ids) entry(id)
    where not exists (
      select 1 from public.site_pages page
      where page.site_id = new.id and page.owner_id = new.owner_id
        and page.id = entry.id::uuid and page.archived_at is null
    )
  ) then
    raise exception 'Navigation or homepage belongs to a different site' using errcode = '22023';
  end if;
  return new;
end;
$$;

create trigger pageforge_site_settings
before insert or update of settings on public.sites
for each row execute function private.check_pageforge_site_settings();
