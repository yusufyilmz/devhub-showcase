import { z } from "zod";

import { requireConfirmedUser } from "@shared/auth";
import { themeOptions } from "@shared/config/theme";
import { isLocale } from "@shared/i18n";
import { createServerClient } from "@shared/lib/supabase";

export type AccountPreferencesData = { accountId: string; preferences: Record<string, unknown> };

const layout = z.strictObject({
  size: z.number().int().min(48).max(208).optional(),
  x: z.number().min(0).max(1),
  y: z.number().min(0).max(1),
});

/** Whether one stored preference key and value are accepted. Shared by the read and the save. */
export function validAccountPreference(key: string, value: unknown) {
  if (key === "mode")
    return (
      value === null || (typeof value === "string" && ["light", "dark", "system"].includes(value))
    );
  if (key === "layout:studio" || key === "layout:portfolio") return layout.safeParse(value).success;
  if (key === "locale") return value === null || isLocale(value);
  if (key === "tips:studio" || key === "tips:portfolio") return typeof value === "boolean";
  if (!key.startsWith("theme:")) return false;
  const name = key.slice(6);
  if (!Object.hasOwn(themeOptions, name)) return false;
  return (
    value === null ||
    (typeof value === "string" &&
      (themeOptions[name as keyof typeof themeOptions] as readonly string[]).includes(value))
  );
}

/** The signed-in account's client and identity. Guests get `user: null`. */
export async function accountSession() {
  const client = await createServerClient();
  const user = await requireConfirmedUser(client, () => new Error("Sign in required")).catch(
    () => null,
  );
  return { client, user };
}

/** Saved preferences for the signed-in account, or null for guests. Only valid entries are returned. */
export async function readAccountPreferences(): Promise<AccountPreferencesData | null> {
  const { client, user } = await accountSession();
  if (!user) return null;
  const { data, error } = await client
    .from("studio_account_preferences")
    .select("key,value")
    .eq("user_id", user.id);
  if (error) throw new Error("Could not load preferences.");
  return {
    accountId: user.id,
    preferences: Object.fromEntries(
      data
        .filter(({ key, value }) => validAccountPreference(key, value))
        .map(({ key, value }) => [key, value]),
    ),
  };
}
