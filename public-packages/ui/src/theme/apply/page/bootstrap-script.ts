import {
  type AppearanceMode,
  type AppearanceValues,
  appearanceAttributeName,
  appearanceOptions,
  companionAccent,
  effectStyleKeys,
  interfaceThemePresets,
  themePreferenceAliases,
} from "../../variables";
import { themeRecordScript } from "./theme-record";

/** Account values that take priority over the ones saved in this browser. */
export type ThemeOverrides = {
  activeMode?: AppearanceMode | null;
  themePreferences: Partial<Record<keyof AppearanceValues, string | null>>;
};

export type ThemeBootstrapOptions = {
  /** The local storage key that holds the saved theme. */
  storageKey: string;
  /** Records written with another version are ignored. */
  version: number;
  fallbackMode: AppearanceMode;
  accountTheme?: ThemeOverrides;
  /** A chosen brand without a chosen theme removes `data-theme`, so the brand colors apply. */
  brandReplacesTheme?: boolean;
};

// The script runs before any module loads, so the shared rules are embedded as lookup tables.
const attributeNames = Object.fromEntries(
  Object.keys(appearanceOptions).map((key) => [key, appearanceAttributeName(key)]),
);
const companionAccents = Object.fromEntries(
  appearanceOptions.companion.map((value) => [value, companionAccent(value)]),
);

/**
 * Script text that applies validated preferences before the browser paints. Render it first in
 * the body, escaping `<` if you inline it in HTML.
 */
export function themeBootstrapScript({
  accountTheme,
  brandReplacesTheme = false,
  fallbackMode,
  storageKey,
  version,
}: ThemeBootstrapOptions) {
  return `(() => {
    const root = document.documentElement;
    ${themeRecordScript(storageKey, version)}
    const account = ${JSON.stringify(accountTheme ?? null)};
    let mode = account?.activeMode === undefined ? state?.activeMode : account.activeMode;
    if (!["light", "dark", "system"].includes(mode)) mode = ${JSON.stringify(fallbackMode)};
    const resolved = mode === "system"
      ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : mode;
    root.dataset.mode = resolved;
    root.classList.toggle("dark", resolved === "dark");
    const options = ${JSON.stringify(appearanceOptions)};
    const aliases = ${JSON.stringify(themePreferenceAliases)};
    const preferences = { ...state?.themePreferences, ...account?.themePreferences };
    const presets = ${JSON.stringify(interfaceThemePresets)};
    const effects = ${JSON.stringify(effectStyleKeys)};
    const names = ${JSON.stringify(attributeNames)};
    const accents = ${JSON.stringify(companionAccents)};
    const preset = root.dataset.theme && options.theme.includes(preferences.theme)
      ? presets[preferences.theme] : {};
    const defaults = {};
    for (const key of Object.keys(options)) {
      if (key === "mode") continue;
      const saved = preferences[key] ?? preset[key];
      const value = Object.hasOwn(aliases[key] ?? {}, saved) ? aliases[key][saved] : saved;
      if (!options[key].includes(value)) continue;
      if (key === "theme") {
        if (root.dataset.theme) root.dataset.theme = value;
        continue;
      }
      if (key === "brand") {
        defaults.brand = root.getAttribute("data-brand");
        delete root.dataset.brand;
        if (${brandReplacesTheme} && !options.theme.includes(preferences.theme)) {
          defaults.theme = root.getAttribute("data-theme");
          delete root.dataset.theme;
          root.dataset.brand = value;
          continue;
        }
        root.dataset.accent = value;
        if (root.dataset.theme) root.dataset.brand = value;
        continue;
      }
      defaults[key] = root.getAttribute(names[key]);
      root.setAttribute(names[key], value);
      if (key === "companion") root.style.setProperty("--companion-accent", accents[value]);
      if (effects.includes(key)) root.style.setProperty("--" + key, value);
      if (key === "scale" && Number.isFinite(Number(value))) {
        root.style.setProperty("--scale-factor", String(Number(value) / 100));
      }
    }
    root.dataset.appearanceDefaults = JSON.stringify(defaults);
  })();`;
}
