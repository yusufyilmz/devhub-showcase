-- Personal UI theme (account) and optional storefront theme snapshot on auction_stores.

alter table public.account_preferences
  add column if not exists theme_settings jsonb not null default '{}'::jsonb;

alter table public.account_preferences drop constraint if exists account_preferences_palette_check;

alter table public.account_preferences
  add constraint account_preferences_palette_check check (
    palette in (
      'default',
      'indigo',
      'teal',
      'emerald',
      'burgundy',
      'graphite',
      'copper',
      'aurora'
    )
  );

grant
  update (locale, appearance, palette, profile_visibility, theme_settings)
  on public.account_preferences to authenticated;

alter table public.auction_stores drop constraint if exists auction_stores_presentation_valid;

alter table public.auction_stores add constraint auction_stores_presentation_valid check (
  jsonb_typeof(draft_presentation) = 'object'
  and (draft_presentation ->> 'layout') in ('classic', 'grid')
  and (draft_presentation ->> 'accent') in ('indigo', 'teal', 'amber')
  and (
    not (draft_presentation ? 'theme')
    or jsonb_typeof(draft_presentation -> 'theme') = 'object'
  )
);