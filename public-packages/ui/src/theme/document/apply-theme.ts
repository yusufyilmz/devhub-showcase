import type { ResolvedTheme } from "../../navigation/theme-toggle/theme-context";
import {
  type AppearanceMode,
  interfaceThemePresets,
  isAppearanceValue,
  themeOptions,
} from "../model/appearance";
import { portfolioThemes } from "../model/portfolio-themes";
import { type ThemePreferences, themePreferenceAliases } from "../model/preferences";

/** The values a page had before saved choices replaced them, keyed by appearance name. */
export type AppearanceRestore = Record<string, string | null>;

export type DocumentTheme = {
  /** A chosen brand without a chosen theme removes `data-theme`, so the brand colors apply. */
  brandReplacesTheme?: boolean;
  /** The viewer's saved choices. */
  preferences: ThemePreferences;
  /** Light or dark. Omit when the host manages the mode itself. */
  mode?: ResolvedTheme;
  /** The page's own accent, used unless the viewer chose a brand. */
  accent?: string;
  /** The page's own icon color. */
  iconColor?: string;
  /** `false` blocks pointer effects until the viewer allows them. */
  pointerEffects?: boolean;
  /** The page's theme. `null` removes it; `undefined` keeps what the page has. */
  theme?: string | null;
};

const accentThemes = new Set<string>(themeOptions.brand);
const portfolioThemeIds = new Set<string>(portfolioThemes.map((theme) => theme.id));

/** `system` follows the device setting. */
export function resolveAppearanceMode(mode: AppearanceMode): ResolvedTheme {
  return mode === "system"
    ? window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light"
    : mode;
}

/** Reads the values the bootstrap script replaced before the first paint. */
export function readAppearanceRestore(root: HTMLElement): AppearanceRestore {
  try {
    return JSON.parse(root.dataset.appearanceDefaults ?? "{}");
  } catch {
    return {};
  }
}

function attributeName(key: string) {
  return `data-${key === "container" ? "container-size" : key}`;
}

function applyAliases(root: HTMLElement, preferences: Record<string, string>) {
  for (const [key, values] of Object.entries(themePreferenceAliases)) {
    const value = preferences[key as keyof typeof preferences];
    if (value && Object.hasOwn(values, value))
      root.setAttribute(attributeName(key), values[value] ?? value);
  }
  if (preferences.scale && /^\d+$/.test(preferences.scale))
    root.style.setProperty("--scale-factor", String(Number(preferences.scale) / 100));
  else root.style.removeProperty("--scale-factor");
}

function writePortfolioTheme(root: HTMLElement, restore: AppearanceRestore, value: string) {
  if (!("portfolio-theme" in restore))
    restore["portfolio-theme"] = root.getAttribute("data-portfolio-theme");
  root.dataset.portfolioTheme = value;
}

function restorePortfolioTheme(root: HTMLElement, restore: AppearanceRestore) {
  const attribute = restore["portfolio-theme"];
  if (attribute) root.dataset.portfolioTheme = attribute;
  else root.removeAttribute("data-portfolio-theme");
}

function applyPreference(
  root: HTMLElement,
  key: string,
  value: string,
  restore: AppearanceRestore,
) {
  if (key === "mode" || key === "theme" || key === "brand") return;
  if (key === "portfolio-theme" && portfolioThemeIds.has(value)) {
    writePortfolioTheme(root, restore, value);
    return;
  }
  if (key === "companion") {
    if (!("companion" in restore)) restore.companion = root.getAttribute("data-companion");
    root.dataset.companion = value;
    root.style.setProperty(
      "--companion-accent",
      value === "white" ? "var(--clr-white)" : `var(--clr-${value}-600)`,
    );
    return;
  }
  if (!(key in restore)) restore[key] = root.getAttribute(attributeName(key));
  if (value) root.setAttribute(attributeName(key), value);
}

function restoreValue(
  root: HTMLElement,
  key: string,
  value: string | null,
  restore: AppearanceRestore,
) {
  if (key === "portfolio-theme") {
    restorePortfolioTheme(root, restore);
    return;
  }
  if (key === "companion") {
    if (value) root.dataset.companion = value;
    else root.removeAttribute("data-companion");
    root.style.removeProperty("--companion-accent");
    return;
  }
  if (value === null) root.removeAttribute(attributeName(key));
  else root.setAttribute(attributeName(key), value);
}

function applyBrand(
  root: HTMLElement,
  { brand, theme }: ThemePreferences,
  restore: AppearanceRestore,
  brandReplacesTheme: boolean,
) {
  if (!brand || !accentThemes.has(brand)) return;
  if (brandReplacesTheme && !isAppearanceValue("theme", theme)) {
    if (!("theme" in restore)) restore.theme = root.getAttribute("data-theme");
    delete root.dataset.theme;
    root.dataset.brand = brand;
    return;
  }
  root.dataset.accent = brand;
  if (root.dataset.theme) root.dataset.brand = brand;
}

function applyPreferences(
  root: HTMLElement,
  saved: ThemePreferences,
  restore: AppearanceRestore,
  brandReplacesTheme: boolean,
) {
  const preferences =
    root.dataset.theme && isAppearanceValue("theme", saved.theme)
      ? { ...interfaceThemePresets[saved.theme], ...saved }
      : saved;
  for (const [key, value] of Object.entries(preferences))
    applyPreference(root, key, value, restore);
  for (const [key, value] of Object.entries(restore)) {
    if (key in preferences) continue;
    restoreValue(root, key, value, restore);
  }
  applyBrand(root, preferences, restore, brandReplacesTheme);
  applyAliases(root, preferences);
}

/**
 * Applies the page's theme and the viewer's choices to `root`. Keep one `restore` object for the
 * life of the page so that removing a choice brings back what the page had.
 */
export function applyDocumentTheme(
  root: HTMLElement,
  {
    accent,
    brandReplacesTheme = false,
    iconColor,
    mode,
    pointerEffects,
    preferences,
    theme,
  }: DocumentTheme,
  restore: AppearanceRestore,
) {
  if (accent !== undefined) restore.accent = accent;
  if (iconColor !== undefined) restore["icon-color"] = iconColor;
  if (pointerEffects === false) restore["effect-allow-pointer-effects"] = "0";
  if (mode) {
    root.dataset.mode = mode;
    root.classList.toggle("dark", mode === "dark");
  }
  // Reapply the page's own values before overlaying the viewer's choices.
  // A theme passed by the host is newer than one a brand replaced earlier.
  if (theme !== undefined) Reflect.deleteProperty(restore, "theme");
  if (theme) root.dataset.theme = preferences.theme ?? theme;
  else if (theme === null) delete root.dataset.theme;
  delete root.dataset.brand;
  if (accent !== undefined) root.dataset.accent = accent;
  applyPreferences(root, preferences, restore, brandReplacesTheme);
}

/** Sets the page's portfolio theme unless the viewer chose one. */
export function applyRoutePortfolioTheme(
  root: HTMLElement,
  portfolioTheme: string | undefined,
  preferences: ThemePreferences,
) {
  if (preferences["portfolio-theme"]) return;
  if (portfolioTheme) root.dataset.portfolioTheme = portfolioTheme;
  else delete root.dataset.portfolioTheme;
}
