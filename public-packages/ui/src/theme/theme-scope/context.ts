"use client";

import { type CSSProperties, createContext, useContext } from "react";

import { effectOptions, isAppearanceValue } from "../model/appearance";
import { getPortfolioThemeVariables } from "../model/portfolio-themes";
import type { ThemeScopeValue } from "./types";

export const ThemeScopeContext = createContext<ThemeScopeValue | null>(null);

function preferenceStyles(appearance: ThemeScopeValue["appearance"]) {
  const style: Record<string, string> = {};
  const portfolio = appearance["portfolio-theme"];
  if (isAppearanceValue("portfolio-theme", portfolio))
    Object.assign(style, getPortfolioThemeVariables(portfolio));
  if (isAppearanceValue("companion", appearance.companion)) {
    style["--companion-accent"] =
      appearance.companion === "white"
        ? "var(--clr-white)"
        : `var(--clr-${appearance.companion}-600)`;
  }
  return style;
}

export function themeScopeAttributes({ mode, theme, brand, appearance }: ThemeScopeValue) {
  const style = preferenceStyles(appearance);
  const attributes: Record<`data-${string}`, string> = {};
  if (mode) attributes["data-mode"] = mode;
  if (theme) attributes["data-theme"] = theme;
  if (brand) attributes["data-brand"] = brand;
  for (const [key, value] of Object.entries(appearance)) {
    if (key === "mode" || key === "theme" || key === "brand") continue;
    // Carry validated overrides into portals and browsers without typed attr().
    // Motion permissions and multipliers must remain under CSS media-query control.
    if (
      value &&
      Object.hasOwn(effectOptions, key) &&
      !key.startsWith("effect-allow-") &&
      !key.endsWith("-multiplier")
    ) {
      style[`--${key}`] = value;
    }
    if (value) attributes[`data-${key === "container" ? "container-size" : key}`] = value;
  }
  const scale = Number(appearance.scale);
  if (Number.isFinite(scale)) style["--scale-factor"] = String(scale / 100);
  return { ...attributes, ...(Object.keys(style).length && { style: style as CSSProperties }) };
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
