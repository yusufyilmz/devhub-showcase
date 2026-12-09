import type {
  UiPaletteId,
  UiRadiusId,
  UiThemeMode,
  UiThemeSettings,
} from "../../repositories/theme-settings";
import { paletteIds, radiusIds } from "../../repositories/theme-settings";

const themeOptionValues: Record<string, readonly string[]> = {
  accent: ["cyan", "violet", "emerald"],
  animation: ["none", "base", "smooth", "bouncy"],
  blur: ["none", "soft", "medium", "strong"],
  border: ["none", "thin", "base", "thick"],
  container: ["small", "medium", "large"],
  font: ["sans", "serif", "mono"],
  "font-size": ["sm", "base", "lg", "xl"],
  scale: ["90", "95", "100", "105", "110"],
  shadow: ["none", "soft", "medium", "strong"],
  spacing: ["compact", "comfortable", "spacious"],
  transition: ["none", "base", "smooth"],
};

const modes = ["dark", "light", "system"] as const;

function cleanPreferences(value: unknown): Record<string, string> | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const entries = Object.entries(value).filter(
    ([key, entry]) =>
      Object.hasOwn(themeOptionValues, key) &&
      typeof entry === "string" &&
      themeOptionValues[key]?.includes(entry),
  );
  return entries.length ? Object.fromEntries(entries) : undefined;
}

function parseActiveMode(raw: unknown): UiThemeMode | null | undefined {
  if (raw === null) return null;
  if (typeof raw === "string" && modes.includes(raw as (typeof modes)[number])) {
    return raw as UiThemeMode;
  }
  return undefined;
}

function parseAppearance(raw: unknown): UiThemeSettings["appearance"] | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const appearance = raw as Record<string, unknown>;
  const palette =
    typeof appearance.palette === "string" &&
    (paletteIds as readonly string[]).includes(appearance.palette)
      ? (appearance.palette as UiPaletteId)
      : undefined;
  const radius =
    typeof appearance.radius === "string" &&
    (radiusIds as readonly string[]).includes(appearance.radius)
      ? (appearance.radius as UiRadiusId)
      : undefined;
  const mouseCircle =
    typeof appearance.mouseCircle === "boolean" ? appearance.mouseCircle : undefined;
  if (!palette && !radius && mouseCircle === undefined) return undefined;
  return { mouseCircle, palette, radius };
}

/** Drop unknown keys before persistence or RLS-facing writes. */
export function sanitizeUiThemeSettings(value: unknown): UiThemeSettings {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const raw = value as Record<string, unknown>;
  const next: UiThemeSettings = {};

  const activeMode = parseActiveMode(raw.activeMode);
  if (activeMode !== undefined) next.activeMode = activeMode;

  const appearance = parseAppearance(raw.appearance);
  if (appearance) next.appearance = appearance;

  const preferences = cleanPreferences(raw.preferences);
  if (preferences) next.preferences = preferences;

  return next;
}
