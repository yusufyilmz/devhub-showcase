import { getPortfolioThemeVariables, portfolioThemes } from "@internal/types";
import {
  type AppearanceMode,
  appearanceOptions,
  interfaceThemePresets,
} from "@mydevstudio/ui/theme/appearance";

import { accountPreferenceSession } from "./accountPreferenceSession";
import { localStorageBase, versionedStorage } from "./browserStorage";
import { storage } from "./local-storage";
import { type ThemePreferences, themePreferenceAliases } from "./themePreferences";

export type ThemeMode = AppearanceMode;
export type ThemeSettings = { activeMode: ThemeMode | null; themePreferences: ThemePreferences };
export type ThemeOverrides = {
  activeMode?: ThemeMode | null;
  themePreferences: Partial<Record<keyof ThemePreferences, string | null>>;
};

const browserTheme = versionedStorage<ThemeSettings>(localStorageBase, storage.theme);
export const themeStorage = {
  ...browserTheme,
  storage: {
    ...browserTheme.storage,
    setItem: (...args: Parameters<typeof browserTheme.storage.setItem>) => {
      if (!accountPreferenceSession.active()) browserTheme.storage.setItem(...args);
    },
  },
};

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

/** Apply validated preferences before the browser paints the document. */
export function themeBootstrapScript(fallback: ThemeMode, accountTheme?: ThemeOverrides) {
  return `(() => {
    const root = document.documentElement;
    let state;
    try {
      const record = JSON.parse(localStorage.getItem(${JSON.stringify(themeStorage.name)}) || "null");
      if (record?.version === ${storage.version}) state = record.state;
    } catch {}
    const account = ${JSON.stringify(accountTheme ?? null)};
    let mode = account?.activeMode === undefined ? state?.activeMode : account.activeMode;
    if (!["light", "dark", "system"].includes(mode)) mode = ${JSON.stringify(fallback)};
    const resolved = mode === "system"
      ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : mode;
    root.dataset.mode = resolved;
    root.classList.toggle("dark", resolved === "dark");
    const options = ${JSON.stringify(appearanceOptions)};
    const aliases = ${JSON.stringify(themePreferenceAliases)};
    const portfolioThemes = ${JSON.stringify(
      Object.fromEntries(
        portfolioThemes.map((theme) => [theme.id, getPortfolioThemeVariables(theme.id)]),
      ),
    )};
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
        root.dataset.accent = value;
        if (root.dataset.theme) root.dataset.brand = value;
        continue;
      }
      if (key === "portfolio-theme") {
        defaults[key] = root.getAttribute("data-portfolio-theme");
        root.dataset.portfolioTheme = value;
        for (const [name, variable] of Object.entries(portfolioThemes[value])) {
          root.style.setProperty(name, variable);
        }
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
