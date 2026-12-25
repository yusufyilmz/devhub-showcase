"use client";

import { createContext, useContext } from "react";

import { themeScopeAttributes } from "./attributes";
import type { ThemeScopeValue } from "./types";

export const ThemeScopeContext = createContext<ThemeScopeValue | null>(null);

/** The nearest scope's values, or null at the document root. */
export function useThemeScopeValue() {
  return useContext(ThemeScopeContext);
}

/**
 * Attributes for portal content, which mounts outside the scope's element. No `className`,
 * so spreading them keeps the element's own classes; `data-mode` carries the mode.
 */
export function useThemeScope() {
  const scope = useContext(ThemeScopeContext);
  return scope ? themeScopeAttributes(scope) : {};
}
