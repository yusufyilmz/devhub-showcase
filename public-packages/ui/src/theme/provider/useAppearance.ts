"use client";

import { useThemeControls } from "../../navigation/theme-toggle/theme-context";
import type { AppearanceMode, AppearanceValue, AppearanceValues } from "../variables";
import {
  type AppearancePatch,
  type AppearancePreference,
  changeAppearance,
  cleanThemePreferences,
} from "../variables";

export type AppearanceChange = AppearancePatch & { mode?: AppearanceMode };

/** Reads and changes the viewer's appearance, under `ThemeProvider` or any other theme host. */
export function useAppearance() {
  const { mode, preferences } = useThemeControls();
  const values = cleanThemePreferences(preferences.values);

  /** Changes only the keys passed. */
  function setAppearanceVariables({ mode: nextMode, ...patch }: AppearanceChange) {
    if (nextMode) preferences.setMode(nextMode);
    if (Object.keys(patch).length === 0) return;
    const change = (current: AppearanceValues) => changeAppearance(current, patch);
    // `updateValues` reads the latest choices, so two calls in one event both survive.
    if (preferences.updateValues) preferences.updateValues(change);
    else preferences.setValues(change(values));
  }
  const setter =
    <K extends AppearancePreference>(key: K) =>
    (value?: AppearanceValue<K>) =>
      setAppearanceVariables({ [key]: value } as AppearancePatch);

  return {
    /** The chosen mode, which may be `system`. `null` until the viewer chooses one. */
    activeMode: preferences.activeMode,
    mode,
    reset: preferences.reset,
    setAppearanceVariables,
    setBrand: setter("brand"),
    setFont: setter("font"),
    setFontSize: setter("font-size"),
    setMode: preferences.setMode,
    setPortfolioTheme: setter("portfolio-theme"),
    setRadius: setter("radius"),
    setSpacing: setter("spacing"),
    setTheme: setter("theme"),
    values,
  };
}
