import type { SupabaseClient } from "@supabase/supabase-js";

import type { UiPaletteId, UiThemeSettings } from "./theme-settings";

export type AccountPreferences = {
  locale: "en" | "tr";
  appearance: "system" | "light" | "dark";
  palette: "default" | UiPaletteId | "teal";
  profile_visibility: "private" | "public";
  theme_settings?: UiThemeSettings;
};

export function readAccountPreferences(client: SupabaseClient, accountId: string) {
  return client
    .from("account_preferences")
    .select("locale,appearance,palette,profile_visibility,theme_settings")
    .eq("user_id", accountId)
    .maybeSingle<AccountPreferences>();
}

export function saveAccountPreferences(
  client: SupabaseClient,
  accountId: string,
  preferences: AccountPreferences,
) {
  return client
    .from("account_preferences")
    .upsert({ user_id: accountId, ...preferences }, { onConflict: "user_id" })
    .select("user_id")
    .single();
}
