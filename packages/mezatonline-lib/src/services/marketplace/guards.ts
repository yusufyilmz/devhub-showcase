import type { AccountPreferences } from "../../repositories/account-preferences";
import type { StorePresentation } from "../../repositories/auction-stores";

const storeKeys = new Set(["accent", "layout", "theme"]);

export function isStorePresentation(value: unknown): value is StorePresentation {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const data = value as Record<string, unknown>;
  if (!Object.keys(data).every((key) => storeKeys.has(key))) return false;
  if (data.theme !== undefined && (typeof data.theme !== "object" || data.theme === null)) {
    return false;
  }
  return (
    (data.layout === "classic" || data.layout === "grid") &&
    (data.accent === "indigo" || data.accent === "teal" || data.accent === "amber")
  );
}

const paletteValues = new Set([
  "aurora",
  "burgundy",
  "copper",
  "default",
  "emerald",
  "graphite",
  "indigo",
  "cyan",
  "studio",
  "teal",
]);

const accountKeys = new Set([
  "appearance",
  "locale",
  "palette",
  "profile_visibility",
  "theme_settings",
]);

export function isAccountPreferences(value: unknown): value is AccountPreferences {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const data = value as Record<string, unknown>;
  if (!Object.keys(data).every((key) => accountKeys.has(key))) return false;
  const themeSettings = data.theme_settings;
  if (
    themeSettings !== undefined &&
    (typeof themeSettings !== "object" || themeSettings === null || Array.isArray(themeSettings))
  ) {
    return false;
  }
  return (
    (data.locale === "en" || data.locale === "tr") &&
    (data.appearance === "system" || data.appearance === "light" || data.appearance === "dark") &&
    typeof data.palette === "string" &&
    paletteValues.has(data.palette) &&
    (data.profile_visibility === "private" || data.profile_visibility === "public")
  );
}
