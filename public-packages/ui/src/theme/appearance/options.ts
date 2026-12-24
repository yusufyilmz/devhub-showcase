import {
  type AppearanceKey,
  type AppearanceValue,
  type AppearanceValues,
  appearanceOptions,
  type EffectVariable,
  effectGroups,
} from "../model/appearance";
import { themePreferenceAliases } from "../model/preferences";
import {
  type AppearanceText,
  appearanceText,
  type HiddenSetting,
} from "./appearance-config-context";

export type AppearancePreference = Exclude<AppearanceKey, "accent" | "mode">;

/** Choosing a pack starts fresh. Store only subsequent edits so defaults can evolve. */
export function updateAppearance<K extends AppearancePreference>(
  current: AppearanceValues,
  key: K,
  value: AppearanceValue<K> | undefined,
): AppearanceValues {
  const next: AppearanceValues =
    key === "theme"
      ? Object.fromEntries(
          Object.entries(current).filter(
            ([name, setting]) =>
              name === "mode" ||
              name.startsWith("effect-allow-") ||
              (setting === "none" && (name === "transition" || name === "animation")),
          ),
        )
      : { ...current };
  if (value !== undefined) return { ...next, [key]: value };
  delete next[key];
  return next;
}

export const appearanceSections = [
  {
    keys: ["theme", "brand", "icon-color", "companion", "gradient", "portfolio-theme"] as const,
    label: "Color",
  },
  {
    keys: ["font", "weight", "tracking"] as const,
    label: "Font",
  },
  {
    keys: ["font-size", "line-height", "scale", "spacing", "radius", "container"] as const,
    label: "Size",
  },
  {
    keys: ["surface", "border", "shadow", "blur", "opacity"] as const,
    label: "Surface",
  },
  {
    keys: ["animation", "transition", "ease", "perspective"] as const,
    label: "Motion",
  },
  { keys: ["effect-intensity"], label: "Effects" },
] as const satisfies readonly {
  label: string;
  keys: readonly AppearancePreference[];
}[];

export type AppearanceSection = (typeof appearanceSections)[number]["label"];
export type AppearanceTile = (typeof appearanceSections)[number]["keys"][number];

export function themePalette(mode: "light" | "dark", text: AppearanceText = appearanceText()) {
  return [
    { color: "var(--primary)", label: text.defaultOption, value: "" as const },
    ...appearanceOptions.theme
      .filter((theme) => !Object.hasOwn(themePreferenceAliases.theme ?? {}, theme))
      .map((theme) => ({
        color: "var(--primary)",
        label: text.name(theme, "theme"),
        mode,
        theme,
        value: theme,
      })),
  ];
}

export function choices<K extends AppearanceTile>(key: K) {
  return appearanceOptions[key].filter(
    (value) => !Object.hasOwn(themePreferenceAliases[key] ?? {}, value),
  );
}

export function matchesSetting(
  query: string,
  key: AppearanceTile | EffectVariable | "mode",
  group: string,
  text: AppearanceText = appearanceText(),
) {
  if (!query) return true;
  const terms = [
    group,
    key,
    text.name(key),
    ...appearanceOptions[key].map((option) => text.name(option, key)),
  ]
    .join(" ")
    .replaceAll("-", " ")
    .toLocaleLowerCase(text.locale);
  return query.split(/[-\s]+/).every((word) => terms.includes(word));
}

export function matchingEffects(
  query: string,
  text: AppearanceText = appearanceText(),
  hidden: readonly HiddenSetting[] = [],
) {
  return effectGroups
    .map(([group, keys]) => ({
      group,
      keys: keys.filter(
        (key) => !hidden.includes(key) && matchesSetting(query, key, text.name(group), text),
      ),
    }))
    .filter(({ keys }) => keys.length > 0);
}
