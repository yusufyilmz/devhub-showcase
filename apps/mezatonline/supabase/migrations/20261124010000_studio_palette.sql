-- Allow the mydevstudio cyan palette on saved account preferences.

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
      'aurora',
      'studio'
    )
  );
