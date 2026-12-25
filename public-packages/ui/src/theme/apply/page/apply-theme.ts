import type { ResolvedTheme } from "../../../navigation/theme-toggle/theme-context";
import {
  type AppearanceMode,
  type AppearanceValues,
  appearanceAttributeName,
  appearanceOptions,
  cleanThemePreferences,
  companionAccent,
  effectStyleKeys,
  interfaceThemePresets,
  isAppearanceValue,
  type SavedAppearance,
} from "../../variables";

/** The values a page had before saved choices replaced them, keyed by appearance name. */
export type AppearanceRestore = Record<string, string | null>;

export type DocumentTheme = {
  /** A chosen brand without a chosen theme removes `data-theme`, so the brand colors apply. */
  brandReplacesTheme?: boolean;
  /** The viewer's saved choices. */
  preferences: SavedAppearance;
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

const accentThemes = new Set<string>(appearanceOptions.brand);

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

function applyPreference(
  root: HTMLElement,
  key: string,
  value: string,
  restore: AppearanceRestore,
) {
  const name = appearanceAttributeName(key);
  if (!(key in restore)) restore[key] = root.getAttribute(name);
  root.setAttribute(name, value);
  if (key === "companion") root.style.setProperty("--companion-accent", companionAccent(value));
}

function restoreValue(root: HTMLElement, key: string, value: string | null) {
  const name = appearanceAttributeName(key);
  if (value === null) root.removeAttribute(name);
  else root.setAttribute(name, value);
  if (key === "companion") root.style.removeProperty("--companion-accent");
}

function applyBrand(
  root: HTMLElement,
  { brand, theme }: AppearanceValues,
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

/** Browsers without typed `attr()` read these from variables, so mirror what was written. */
function syncStyles(root: HTMLElement, scale: string | undefined) {
  const percent = Number(scale);
  if (Number.isFinite(percent)) root.style.setProperty("--scale-factor", String(percent / 100));
  else root.style.removeProperty("--scale-factor");
  for (const key of effectStyleKeys) {
    const value = root.getAttribute(appearanceAttributeName(key));
    if (value) root.style.setProperty(`--${key}`, value);
    else root.style.removeProperty(`--${key}`);
  }
}

function applyPreferences(
  root: HTMLElement,
  saved: SavedAppearance,
  restore: AppearanceRestore,
  brandReplacesTheme: boolean,
) {
  const preset =
    root.dataset.theme && isAppearanceValue("theme", saved.theme)
      ? interfaceThemePresets[saved.theme]
      : {};
  const preferences = cleanThemePreferences({ ...preset, ...saved });
  for (const [key, value] of Object.entries(preferences)) {
    if (key === "mode" || key === "theme" || key === "brand") continue;
    applyPreference(root, key, value, restore);
  }
  for (const [key, value] of Object.entries(restore)) {
    if (!(key in preferences)) restoreValue(root, key, value);
  }
  applyBrand(root, preferences, restore, brandReplacesTheme);
  syncStyles(root, preferences.scale);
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
  // A brand the page came with returns when the viewer stops choosing one.
  if (!("brand" in restore)) restore.brand = root.getAttribute("data-brand");
  delete root.dataset.brand;
  if (accent !== undefined) root.dataset.accent = accent;
  applyPreferences(root, preferences, restore, brandReplacesTheme);
}

/** Sets the page's portfolio theme unless the viewer chose one. */
export function applyRoutePortfolioTheme(
  root: HTMLElement,
  portfolioTheme: string | undefined,
  preferences: SavedAppearance,
) {
  if (preferences["portfolio-theme"]) return;
  if (portfolioTheme) root.dataset.portfolioTheme = portfolioTheme;
  else delete root.dataset.portfolioTheme;
}
