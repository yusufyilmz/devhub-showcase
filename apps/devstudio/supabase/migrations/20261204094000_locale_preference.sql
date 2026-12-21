-- The account preference API accepts a `locale` key; allow it in the key constraint.
-- Values are validated by the API (isLocale) before they are written.
alter table public.studio_account_preferences
  drop constraint if exists studio_account_preferences_key_check;
alter table public.studio_account_preferences
  add constraint studio_account_preferences_key_check check (
    key ~ '^(mode|locale|theme:[a-z-]{1,40}|layout:(studio|portfolio)|tips:(studio|portfolio))$'
  );
