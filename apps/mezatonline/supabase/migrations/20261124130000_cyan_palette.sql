-- Allow the cyan palette id used by the theme customizer.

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
      'studio',
      'cyan'
    )
  );
