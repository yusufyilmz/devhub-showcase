import { localStorageBase, versionedStorage } from "@mystudio/services/storage";
import type { AppearanceMode, ThemePreferences } from "@mystudio/ui/theme/appearance";

import { accountPreferenceSession } from "../storage/account-preference-session";
import { storage } from "../storage/local-storage";

export type ThemeMode = AppearanceMode;
export type ThemeSettings = { activeMode: ThemeMode | null; themePreferences: ThemePreferences };
const browserTheme = versionedStorage<ThemeSettings>(
  localStorageBase,
  storage.theme,
  storage.version,
);
export const themeStorage = {
  ...browserTheme,
  storage: {
    ...browserTheme.storage,
    setItem: (...args: Parameters<typeof browserTheme.storage.setItem>) => {
      if (!accountPreferenceSession.active()) browserTheme.storage.setItem(...args);
    },
  },
};

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}
