import { z } from "zod";

import { isLocale } from "@internal/config/i18n";
import { readAccountPreferenceRows } from "@internal/lib/services/account-preferences";
import { cleanThemePreferences, isAppearanceKey } from "@mystudio/ui/theme/appearance";

export type AccountPreferencesData = { accountId: string; preferences: Record<string, unknown> };

const activity = z.strictObject({
  read: z.array(z.string().regex(/^[A-Za-z0-9_:-]{1,64}$/)).max(100),
  until: z.number().int().nonnegative(),
  updatedAt: z.number().int().nonnegative(),
});

const layout = z.strictObject({
  hidden: z.boolean().optional(),
  size: z.number().int().min(48).max(208).optional(),
  x: z.number().min(0).max(1),
  y: z.number().min(0).max(1),
});

/** Whether one stored preference key and value are accepted. Shared by the read and the save. */
export function validAccountPreference(key: string, value: unknown) {
  if (key === "activity:studio") return activity.safeParse(value).success;
  if (key === "mode")
    return (
      value === null || (typeof value === "string" && ["light", "dark", "system"].includes(value))
    );
  if (key === "layout:studio" || key === "layout:portfolio") return layout.safeParse(value).success;
  if (key === "locale") return value === null || isLocale(value);
  if (key === "tips:studio" || key === "tips:portfolio") return typeof value === "boolean";
  if (!key.startsWith("theme:")) return false;
  const name = key.slice(6);
  // Cleaning keeps retired names too, so older saved rows are not dropped.
  return (
    isAppearanceKey(name) &&
    (value === null || cleanThemePreferences({ [name]: value })[name] !== undefined)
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
