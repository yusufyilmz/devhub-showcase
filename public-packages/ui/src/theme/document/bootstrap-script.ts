import { type AppearanceMode, appearanceOptions, interfaceThemePresets } from "../model/appearance";
import { type ThemePreferences, themePreferenceAliases } from "../model/preferences";
import { themeRecordScript } from "./theme-record";

/** Account values that take priority over the ones saved in this browser. */
export type ThemeOverrides = {
  activeMode?: AppearanceMode | null;
  themePreferences: Partial<Record<keyof ThemePreferences, string | null>>;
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
    const preset = root.dataset.theme && options.theme.includes(preferences.theme)
      ? presets[preferences.theme] : {};
    const defaults = {};
    for (const key of Object.keys(options)) {
      if (key === "mode") continue;
      const value = preferences[key] ?? preset[key];
      const alias = Object.hasOwn(aliases[key] ?? {}, value) ? aliases[key][value] : undefined;
      if (!options[key].includes(value) && !(key === "spacing" && options[key].includes(alias))) continue;
      if (key === "theme") {
        if (root.dataset.theme) root.dataset.theme = value;
        continue;
      }
      if (key === "brand") {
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
      if (key === "portfolio-theme") {
        defaults[key] = root.getAttribute("data-portfolio-theme");
        root.dataset.portfolioTheme = value;
        continue;
      }
      if (key === "companion") {
        defaults[key] = root.getAttribute("data-companion");
        root.dataset.companion = value;
        root.style.setProperty(
          "--companion-accent",
          value === "white" ? "var(--clr-white)" : "var(--clr-" + value + "-600)",
        );
        continue;
      }
      const attribute = "data-" + (key === "container" ? "container-size" : key);
      defaults[key] = root.getAttribute(attribute);
      root.setAttribute(attribute, alias ?? value);
      if (key === "scale" && Number.isFinite(Number(value))) {
        root.style.setProperty("--scale-factor", String(Number(value) / 100));
      }
    }
    root.dataset.appearanceDefaults = JSON.stringify(defaults);
  })();`;
}
