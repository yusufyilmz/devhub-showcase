"use client";

import { createContext, useContext } from "react";

import type { AppearanceKey } from "../model/appearance";
import { appearanceLabel } from "./styles";

/** Every fixed text of the appearance panel, its dialog and the theme toggle. */
export const defaultAppearanceLabels = {
  appearanceControls: "Appearance controls",
  categories: "Appearance categories",
  categoryStep: "Category {index} of {count}",
  clearSearch: "Clear search",
  close: "Close",
  colorMode: "Color mode",
  darkTheme: "Switch to dark theme",
  defaultOption: "Default",
  dialogDescription:
    "Choose your colors, typography and space. Sign in to sync your preferences across devices.",
  dialogTitle: "Make yourself at home",
  empty: "No settings found. Try “shadow” or “corners”.",
  hideCompanion: "Hide companion",
  lightTheme: "Switch to light theme",
  mode: "Mode",
  pageDefault: "Page default",
  portfolioThemes: "Portfolio themes",
  reset: "Reset appearance",
  search: "Search appearance",
  searchPlaceholder: "Search settings…",
  selected: "{count} selected",
  showCompanion: "Show companion",
  themeSettings: "Theme settings",
};

export type AppearanceLabels = Partial<typeof defaultAppearanceLabels> & {
  /**
   * Names of categories, settings, options and effect groups by id, such as `brand`,
   * `radius`, `serif` or `Motion`. `<setting>.<option>` wins over the plain option id.
   */
  names?: Readonly<Record<string, string>>;
  /** Used to lower-case search text, such as `tr`. */
  locale?: string;
};

export type HiddenSetting = AppearanceKey | "mode";

export type AppearanceConfig = {
  labels?: AppearanceLabels;
  hidden?: readonly HiddenSetting[];
};

export const AppearanceConfigContext = createContext<AppearanceConfig>({});

export type AppearanceText = typeof defaultAppearanceLabels & {
  locale?: string;
  /** The shown name of `id`, optionally as an option of `setting`. */
  name: (id: string, setting?: string, fallback?: string) => string;
};

export function appearanceText(labels: AppearanceLabels = {}): AppearanceText {
  const { names = {}, ...copy } = labels;
  return {
    ...defaultAppearanceLabels,
    ...copy,
    name: (id, setting, fallback) =>
      (setting ? names[`${setting}.${id}`] : undefined) ??
      names[id] ??
      fallback ??
      appearanceLabel(id),
  };
}

export function useAppearanceText() {
  return appearanceText(useContext(AppearanceConfigContext).labels);
}
