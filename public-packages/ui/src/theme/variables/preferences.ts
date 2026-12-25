// Cleaning saved choices, which may be old, damaged or hand-edited.
import { type AppearanceValues, isAppearanceKey, isAppearanceValue } from "./options";

/** Retired names that saved choices may still hold, and what each means now. */
export const themePreferenceAliases: Record<string, Record<string, string>> = {
  animation: { base: "smooth", elastic: "bouncy" },
  border: { moderate: "base" },
  radius: { circle: "pill", moderate: "base", none: "square" },
  shadow: { deep: "strong", subtle: "soft" },
  spacing: { cozy: "spacious", extra: "spacious", relaxed: "spacious", wide: "spacious" },
  transition: { elastic: "bouncy" },
};

function currentName(key: string, value: unknown) {
  const aliases = themePreferenceAliases[key] ?? {};
  return typeof value === "string" && Object.hasOwn(aliases, value) ? aliases[value] : value;
}

/** Keeps only known settings and values, under their current names. */
export function cleanThemePreferences(value: unknown): AppearanceValues {
  if (!value || typeof value !== "object") return {};
  return Object.fromEntries(
    Object.entries(value)
      .map(([key, entry]) => [key, currentName(key, entry)] as const)
      .filter(([key, entry]) => isAppearanceKey(key) && isAppearanceValue(key, entry)),
  );
}
