import {
  type AppearanceKey,
  appearanceOptions,
  type EffectVariable,
  effectGroups,
} from "@shared/config/theme";
import { themePreferenceAliases } from "@shared/runtime/storage";

import { appearanceLabel } from "./styles";

export type AppearancePreference = Exclude<AppearanceKey, "accent" | "mode">;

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

export function choices<K extends AppearanceTile>(key: K) {
  return appearanceOptions[key].filter(
    (value) => !Object.hasOwn(themePreferenceAliases[key] ?? {}, value),
  );
}

export function matchesSetting(
  query: string,
  key: AppearanceTile | EffectVariable | "mode",
  group: string,
) {
  if (!query) return true;
  const terms = [group, key, appearanceLabel(key), ...appearanceOptions[key].map(appearanceLabel)]
    .join(" ")
    .replaceAll("-", " ")
    .toLowerCase();
  return query.split(/[-\s]+/).every((word) => terms.includes(word));
}

export function matchingEffects(query: string) {
  return effectGroups
    .map(([group, keys]) => ({
      group,
      keys: keys.filter((key) => matchesSetting(query, key, group)),
    }))
    .filter(({ keys }) => keys.length > 0);
}
