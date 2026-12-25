"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import { type ResolvedTheme, ThemeContext } from "../../navigation/theme-toggle/theme-context";
import {
  type AppearanceRestore,
  applyDocumentTheme,
  applyRoutePortfolioTheme,
  readAppearanceRestore,
  resolveAppearanceMode,
} from "../apply/page/apply-theme";
import type { AppearanceMode, AppearanceValue } from "../variables";
import { cleanThemePreferences } from "../variables";
import type { ThemeStore } from "./theme-store";
import { useThemeSettings } from "./useThemeStore";

export type ThemeProviderProps = {
  /** The app's store, from `createThemeStore`. */
  store: ThemeStore;
  accent?: AppearanceValue<"accent">;
  /** A chosen brand without a chosen theme removes `data-theme`, so the brand colors apply. */
  brandReplacesTheme?: boolean;
  children: ReactNode;
  defaultIconColor?: AppearanceValue<"icon-color">;
  defaultTheme?: AppearanceValue<"theme"> | null;
  defaultMode: AppearanceMode;
  /** `false` turns pointer effects, such as the mouse glow, off until the visitor allows them. */
  defaultPointerEffects?: boolean;
  portfolioTheme?: string;
  /** The mode that resetting the appearance chooses. */
  resetMode?: AppearanceMode;
};

/** Applies the page's theme and the visitor's choices, and supplies them to theme controls. */
export function ThemeProvider({
  store,
  accent,
  brandReplacesTheme,
  children,
  defaultIconColor = "inherit",
  defaultTheme,
  defaultMode,
  defaultPointerEffects,
  portfolioTheme,
  resetMode = "system",
}: ThemeProviderProps) {
  const [mode, setMode] = useState<ResolvedTheme>(defaultMode === "light" ? "light" : "dark");
  const { activeMode, themePreferences } = useThemeSettings(store);
  const restoreRef = useRef<AppearanceRestore | null>(null);
  useEffect(() => {
    store.hydrate();
    const root = document.documentElement;
    const restore = restoreRef.current ?? readAppearanceRestore(root);
    restoreRef.current = restore;
    const apply = () => {
      const { activeMode, themePreferences } = store.getState();
      const resolved = resolveAppearanceMode(activeMode ?? defaultMode);
      setMode(resolved);
      applyDocumentTheme(
        root,
        {
          accent,
          brandReplacesTheme,
          iconColor: defaultIconColor,
          mode: resolved,
          pointerEffects: defaultPointerEffects,
          preferences: themePreferences,
          theme: defaultTheme,
        },
        restore,
      );
    };
    apply();
    applyRoutePortfolioTheme(root, portfolioTheme, store.getState().themePreferences);
    const unsubscribe = store.subscribe(apply);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncTabs = (event: StorageEvent) => {
      if (event.key === store.storageKey || event.key === null) store.reload();
    };
    media.addEventListener("change", apply);
    window.addEventListener("storage", syncTabs);
    return () => {
      unsubscribe();
      media.removeEventListener("change", apply);
      window.removeEventListener("storage", syncTabs);
    };
  }, [
    store,
    accent,
    brandReplacesTheme,
    defaultIconColor,
    defaultTheme,
    defaultMode,
    defaultPointerEffects,
    portfolioTheme,
  ]);
  const toggle = () => store.setState({ activeMode: mode === "dark" ? "light" : "dark" });
  return (
    <ThemeContext.Provider
      value={{
        mode,
        preferences: {
          activeMode,
          reset: () => store.setState({ activeMode: resetMode, themePreferences: {} }),
          setMode: (next) => store.setState({ activeMode: next }),
          setValues: (values) => store.setState({ themePreferences: values }),
          updateValues: (change) =>
            store.setState({
              themePreferences: change(cleanThemePreferences(store.getState().themePreferences)),
            }),
          values: cleanThemePreferences(themePreferences),
        },
        toggle,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
