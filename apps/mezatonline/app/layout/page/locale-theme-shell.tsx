"use client";

import type { ReactNode } from "react";

import type { UiThemeSettings } from "@shared/mezatonline-lib/repositories/theme-settings";

import { type PersistThemeSettings, ThemePersistenceProvider } from "../../theme/theme-persistence";

export function LocaleThemeShell({
  children,
  initialSettings,
  persist,
}: {
  children: ReactNode;
  initialSettings?: UiThemeSettings | null;
  persist?: PersistThemeSettings;
}) {
  return (
    <ThemePersistenceProvider initialSettings={initialSettings} persist={persist} scope="account">
      {children}
    </ThemePersistenceProvider>
  );
}
