"use client";

import { createThemeStore } from "@mystudio/ui/theme/providers";

import { themeStorage } from "../lib/account/theme-storage";

/** Studio's one visitor theme store. */
export const themeStore = createThemeStore({
  storageKey: themeStorage.name,
  version: themeStorage.version,
});
