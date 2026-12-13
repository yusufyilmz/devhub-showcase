"use client";

import { createContext } from "react";

export type ResolvedTheme = "light" | "dark";

export const ThemeContext = createContext<{ mode: ResolvedTheme; toggle: () => void }>({
  mode: "dark",
  toggle: () => {},
});
