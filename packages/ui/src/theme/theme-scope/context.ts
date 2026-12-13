"use client";

import { type CSSProperties, createContext, useContext } from "react";

import type { ThemeScopeValue } from "./types";

export const ThemeScopeContext = createContext<ThemeScopeValue | null>(null);

export function themeScopeAttributes({ mode, theme, brand, appearance }: ThemeScopeValue) {
  const attributes: Record<`data-${string}`, string> = {};
  if (mode) attributes["data-mode"] = mode;
  if (theme) attributes["data-theme"] = theme;
  if (brand) attributes["data-brand"] = brand;
  for (const [key, value] of Object.entries(appearance)) {
    if (key === "mode" || key === "theme" || key === "brand") continue;
    if (value) attributes[`data-${key === "container" ? "container-size" : key}`] = value;
  }
  const scale = Number(appearance.scale);
  return {
    ...attributes,
    ...(Number.isFinite(scale) && {
      style: { "--text-scale": String(scale / 100) } as CSSProperties,
    }),
  };
}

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
