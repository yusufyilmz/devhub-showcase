-- Store only bounded notification identifiers and timing. Existing owner RLS
-- and all other preference size limits remain in force.
alter table public.studio_account_preferences
  drop constraint studio_account_preferences_key_check,
  drop constraint studio_account_preferences_value_check,
  add constraint studio_account_preferences_key_check check (
    key ~ '^(mode|locale|theme:[a-z-]{1,40}|layout:(studio|portfolio)|tips:(studio|portfolio)|activity:studio)$'
  ),
  add constraint studio_account_preferences_value_check check (
    octet_length(value::text) <= case when key='activity:studio' then 7168 else 512 end
  );
