"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import { type AppearanceValue, cleanThemePreferences } from "@mystudio/ui/theme/appearance";
import { type ResolvedTheme, ThemeContext } from "@mystudio/ui/theme/context";
import {
  type AppearanceRestore,
  applyDocumentTheme,
  applyRoutePortfolioTheme,
  readAppearanceRestore,
  resolveAppearanceMode,
} from "@mystudio/ui/theme/document";

import { accountPreferenceSession } from "../storage/account-preference-session";
import { type ThemeMode, themeStorage } from "./theme-storage";
import { useThemeStore } from "./theme-store";

export type ThemeProviderOptions = {
  accent: "cyan" | "violet" | "emerald";
  children: ReactNode;
  defaultIconColor?: AppearanceValue<"icon-color">;
  defaultTheme?: AppearanceValue<"theme"> | null;
  defaultMode: ThemeMode;
  portfolioTheme?: string;
};

export function ThemeProvider({
  accent,
  children,
  defaultIconColor = "inherit",
  defaultTheme,
  defaultMode,
  portfolioTheme,
}: ThemeProviderOptions) {
  const [mode, setMode] = useState<ResolvedTheme>(defaultMode === "light" ? "light" : "dark");
  const { activeMode, themePreferences, setActiveMode } = useThemeStore();
  const restoreRef = useRef<AppearanceRestore | null>(null);
  useEffect(() => {
    if (!useThemeStore.persist.hasHydrated()) useThemeStore.persist.rehydrate();
    const root = document.documentElement;
    const restore = restoreRef.current ?? readAppearanceRestore(root);
    restoreRef.current = restore;
    const apply = () => {
      const { activeMode, themePreferences } = useThemeStore.getState();
      const resolved = resolveAppearanceMode(activeMode ?? defaultMode);
      setMode(resolved);
      applyDocumentTheme(
        root,
        {
          accent,
          iconColor: defaultIconColor,
          mode: resolved,
          preferences: themePreferences,
          theme: defaultTheme,
        },
        restore,
      );
    };
    apply();
    applyRoutePortfolioTheme(root, portfolioTheme, useThemeStore.getState().themePreferences);
    const unsubscribe = useThemeStore.subscribe(apply);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncStorage = (event: StorageEvent) => {
      if (
        !accountPreferenceSession.active() &&
        (event.key === themeStorage.name || event.key === null)
      )
        useThemeStore.persist.rehydrate();
    };
    media.addEventListener("change", apply);
    window.addEventListener("storage", syncStorage);
    return () => {
      unsubscribe();
      media.removeEventListener("change", apply);
      window.removeEventListener("storage", syncStorage);
    };
  }, [accent, defaultIconColor, defaultTheme, defaultMode, portfolioTheme]);
  const toggle = () => setActiveMode(mode === "dark" ? "light" : "dark");
  return (
    <ThemeContext.Provider
      value={{
        mode,
        preferences: {
          activeMode,
          reset: () => useThemeStore.setState({ activeMode: "system", themePreferences: {} }),
          setMode: setActiveMode,
          setValues: (values) => useThemeStore.setState({ themePreferences: values }),
          values: cleanThemePreferences(themePreferences),
        },
        toggle,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
