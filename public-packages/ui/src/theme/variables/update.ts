// No "use client": pure rules for changing saved choices.
import {
  type AppearanceKey,
  type AppearanceValue,
  type AppearanceValues,
  isAppearanceValue,
} from "./options";
import { getPortfolioThemeAppearance } from "./portfolio-themes";

export type AppearancePreference = Exclude<AppearanceKey, "accent" | "mode">;

/** Several choices at once. A key given `undefined` is cleared. */
export type AppearancePatch = {
  [K in AppearancePreference]?: AppearanceValue<K> | undefined;
};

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

// A theme starts fresh and a portfolio theme brings a preset, so both go before the rest.
const rank = (key: AppearancePreference) =>
  key === "theme" ? 0 : key === "portfolio-theme" ? 1 : 2;

/** Applies several choices in an order that keeps each explicit one. */
export function changeAppearance(
  current: AppearanceValues,
  patch: AppearancePatch,
): AppearanceValues {
  const keys = (Object.keys(patch) as AppearancePreference[]).sort(
    (first, second) => rank(first) - rank(second),
  );
  let values = current;
  for (const key of keys) {
    const value = patch[key];
    values =
      key === "portfolio-theme" && isAppearanceValue("portfolio-theme", value)
        ? { ...values, ...getPortfolioThemeAppearance(value), "portfolio-theme": value }
        : updateAppearance(values, key, value);
  }
  return values;
}
