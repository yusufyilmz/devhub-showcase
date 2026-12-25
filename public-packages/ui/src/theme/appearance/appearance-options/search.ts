import {
  type AppearanceText,
  appearanceText,
  type HiddenSetting,
} from "../../providers/labels/appearance-config-context";
import {
  type AppearanceSection,
  type AppearanceTile,
  appearanceOptions,
  type EffectVariable,
  effectGroups,
} from "../../variables";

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

export function modeMatches(
  only: AppearanceSection | undefined,
  query: string,
  text: AppearanceText,
  hidden: readonly HiddenSetting[],
) {
  if (hidden.includes("mode")) return false;
  return only ? only === "Color" : matchesSetting(query, "mode", text.colorMode, text);
}
