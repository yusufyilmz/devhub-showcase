"use client";

import { createContext, useContext, useState } from "react";

import type { AppearanceMode, AppearanceValues } from "../../theme/variables";

export type ResolvedTheme = "light" | "dark";

export interface ThemePreferences {
  activeMode: AppearanceMode | null;
  reset: () => void;
  setMode: (mode: AppearanceMode) => void;
  setValues: (values: AppearanceValues) => void;
  /** Changes the latest saved choices. A host without it gets `setValues`. */
  updateValues?: (change: (current: AppearanceValues) => AppearanceValues) => void;
  values: AppearanceValues;
}

export const ThemeContext = createContext<{
  mode: ResolvedTheme;
  toggle: () => void;
  preferences?: ThemePreferences;
} | null>(null);

/** Standalone controls keep edits locally until a host supplies controlled preferences. */
export function useThemeControls() {
  const host = useContext(ThemeContext);
  const [activeMode, setMode] = useState<AppearanceMode | null>(null);
  const [values, setValues] = useState<AppearanceValues>({});
  const mode = host?.mode ?? (activeMode === "light" ? "light" : "dark");
  return {
    mode,
    preferences: host?.preferences ?? {
      activeMode,
      reset: () => {
        setMode(null);
        setValues({});
      },
      setMode,
      setValues,
      updateValues: setValues,
      values,
    },
    toggle: host?.toggle ?? (() => setMode(mode === "light" ? "dark" : "light")),
  };
}
