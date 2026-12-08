import { z } from "zod";

import { themeOptions } from "@shared/config/theme";
import { isLocale } from "@shared/i18n";
import { readAccountPreferenceRows } from "@shared/lib/services/account-preferences";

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

/** Saved preferences for the signed-in account, or null for guests. Only valid entries are returned. */
export async function readAccountPreferences(): Promise<AccountPreferencesData | null> {
  const result = await readAccountPreferenceRows();
  if (!result) return null;
  return {
    accountId: result.accountId,
    preferences: Object.fromEntries(
      result.entries
        .filter(({ key, value }) => validAccountPreference(key, value))
        .map(({ key, value }) => [key, value]),
    ),
  };
}
