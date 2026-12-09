"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";

import type { UiThemeSettings } from "@shared/mezatonline-lib/repositories/theme-settings";
import { useTheme } from "next-themes";

import { useThemeStore } from "@/app/runtime/user";

import { defaultAppearance } from "../lib/appearance";
import { readStoredAppearance } from "../lib/appearance-client";
import { applyUiThemeSettings } from "../lib/apply-ui-theme-settings";

export type ThemePersistenceScope = "account" | "store";

export type PersistThemeSettings = (settings: UiThemeSettings) => Promise<unknown>;

const ThemePersistenceContext = createContext<{
  persist?: PersistThemeSettings;
  scope: ThemePersistenceScope;
} | null>(null);

export function useThemePersistence() {
  return useContext(ThemePersistenceContext);
}

export function collectUiThemeSettings(): UiThemeSettings {
  const activeMode = useThemeStore.getState().activeMode;
  const preferences = useThemeStore.getState().themePreferences;
  const stored = readStoredAppearance();
  const appearance = {
    mouseCircle: stored?.mouseCircle ?? defaultAppearance.mouseCircle,
    palette: stored?.palette ?? defaultAppearance.palette,
    radius: stored?.radius ?? defaultAppearance.radius,
  };
  return {
    activeMode,
    appearance,
    preferences: Object.keys(preferences).length ? preferences : undefined,
  };
}

export function ThemePersistenceProvider({
  children,
  initialSettings,
  persist,
  scope = "account",
}: {
  children: ReactNode;
  initialSettings?: UiThemeSettings | null;
  persist?: PersistThemeSettings;
  scope?: ThemePersistenceScope;
}) {
  const { setTheme } = useTheme();
  const hydrated = useRef(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!initialSettings || hydrated.current) return;
    hydrated.current = true;
    if (initialSettings.activeMode) {
      setTheme(initialSettings.activeMode);
      useThemeStore.getState().setActiveMode(initialSettings.activeMode);
    }
    if (initialSettings.preferences) {
      useThemeStore.getState().setThemePreferences(initialSettings.preferences);
    }
    applyUiThemeSettings(initialSettings);
  }, [initialSettings, setTheme]);

  const debouncedPersist = useCallback(
    (settings: UiThemeSettings) =>
      new Promise<void>((resolve) => {
        if (!persist) {
          resolve();
          return;
        }
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
          persist(settings).finally(resolve);
        }, 700);
      }),
    [persist],
  );

  const value = useMemo(
    () => ({
      persist: persist ? debouncedPersist : undefined,
      scope,
    }),
    [debouncedPersist, persist, scope],
  );

  return (
    <ThemePersistenceContext.Provider value={value}>{children}</ThemePersistenceContext.Provider>
  );
}
