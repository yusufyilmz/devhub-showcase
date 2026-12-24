"use client";

import { createThemeStore } from "@mystudio/ui/theme/provider";

/** MyDevPortfolio's one visitor theme store. */
export const themeStore = createThemeStore({ storageKey: "mystudio:theme", version: 2 });
