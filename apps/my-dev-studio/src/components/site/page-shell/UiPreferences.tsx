"use client";

import { type ReactNode, useContext } from "react";

import {
  accountPreferenceSession,
  cleanThemePreferences,
  companionStorage,
} from "@shared/runtime/storage";
import { ThemeContext as RuntimeThemeContext, useThemeStore } from "@shared/runtime/user";
import { CompanionLayoutContext, type CompanionLayoutStorage } from "@shared/ui/agent-companion";
import { ThemeContext } from "@shared/ui/theme/context";

const layouts: CompanionLayoutStorage = {
  readLayout: companionStorage.readLayout,
  subscribe: accountPreferenceSession.subscribe,
  writeLayout: companionStorage.writeLayout,
};

export function UiPreferences({ children }: { children: ReactNode }) {
  const theme = useContext(RuntimeThemeContext);
  const { activeMode, themePreferences, setActiveMode } = useThemeStore();
  return (
    <ThemeContext.Provider
      value={{
        ...theme,
        preferences: {
          activeMode,
          reset: () => useThemeStore.setState({ activeMode: null, themePreferences: {} }),
          setMode: setActiveMode,
          setValues: (values) => useThemeStore.setState({ themePreferences: values }),
          values: cleanThemePreferences(themePreferences),
        },
      }}
    >
      <CompanionLayoutContext.Provider value={layouts}>{children}</CompanionLayoutContext.Provider>
    </ThemeContext.Provider>
  );
}
