import {
  type AppearanceKey,
  type AppearanceValues,
  isAppearanceKey,
  isAppearanceValue,
} from "@mydevstudio/ui/theme/appearance";

export type ThemePreferences = Partial<Record<AppearanceKey, string>>;

export const themePreferenceAliases: Record<string, Record<string, string>> = {
  animation: { base: "smooth", elastic: "bouncy" },
  border: { moderate: "base" },
  radius: { circle: "pill", moderate: "base", none: "square" },
  shadow: { deep: "strong", subtle: "soft" },
  spacing: { cozy: "spacious", extra: "spacious", relaxed: "spacious", wide: "spacious" },
  transition: { elastic: "bouncy" },
};

export function cleanThemePreferences(value: unknown): AppearanceValues {
  if (!value || typeof value !== "object") return {};
  return Object.fromEntries(
    Object.entries(value)
      .map(
        ([key, entry]) =>
          [
            key,
            typeof entry === "string" && Object.hasOwn(themePreferenceAliases[key] ?? {}, entry)
              ? themePreferenceAliases[key]?.[entry]
              : entry,
          ] as const,
      )
      .filter(([key, entry]) => isAppearanceKey(key) && isAppearanceValue(key, entry)),
  );
}
