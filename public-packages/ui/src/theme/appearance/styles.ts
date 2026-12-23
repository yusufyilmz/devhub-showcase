import type { CSSProperties } from "react";

import { portfolioThemes } from "../model/portfolio-themes";

const preferenceNames: Record<string, string> = {
  brand: "Brand palette",
  companion: "Companion",
  ease: "Easing",
  font: "Font",
  mono: "Monospace",
  "noto-sans-thai": "Noto Sans Thai",
  "portfolio-theme": "Portfolio preset",
  radius: "Corners",
  "royal-indigo": "Royal Indigo",
  saas: "SaaS",
  sans: "Geist Sans",
  serif: "Editorial Serif",
  theme: "Interface theme",
};
export const appearanceLabel = (value: string) =>
  preferenceNames[value] ?? (value.charAt(0).toUpperCase() + value.slice(1)).replaceAll("-", " ");
export function appearanceSample(key: string, value: string) {
  if (!value || key === "icon-color") return "";
  if (key === "accent" || key === "brand" || key === "companion" || key === "effect-intensity")
    return "";
  if (
    key === "theme" ||
    key === "portfolio-theme" ||
    ["font", "font-size", "weight", "tracking", "line-height"].includes(key)
  )
    return "Aa";
  return "▰ ▰";
}
/** Pair with data-portfolio-theme on the same element, which supplies the variables. */
export function portfolioPreviewStyle(value: string): CSSProperties {
  const theme = portfolioThemes.find((item) => item.id === value);
  if (!theme) return {};
  return {
    background: `rgb(var(--portfolio-surface-${theme.swatch}))`,
    borderRadius: "var(--portfolio-radius)",
    color: `rgb(var(--portfolio-text-${theme.swatch}))`,
    fontFamily: "var(--portfolio-display)",
  };
}

type EffectRecipe = Record<`data-${string}`, string>;

/** The shared recipe attribute each effect override previews, so the chip reads the real theme values. */
export function effectRecipe(key: string): EffectRecipe | undefined {
  if (key.startsWith("effect-glow-")) return { "data-elevation": "glow" };
  if (key.startsWith("effect-ambient-shadow-")) return { "data-elevation": "ambient" };
  if (key === "effect-frosted-opacity" || key === "effect-frosted-blur")
    return { "data-material": "frosted" };
  if (key === "effect-translucent-opacity") return { "data-material": "translucent" };
  if (key.startsWith("effect-glass-")) return { "data-material": "glass" };
  if (key.startsWith("effect-gradient-")) return { "data-fill": "gradient" };
  if (key === "effect-border-width") return { "data-border-effect": "gradient" };
  if (key.startsWith("effect-beam-")) return { "data-border-effect": "beam" };
  if (key === "effect-shine-opacity") return { "data-border-effect": "shine" };
  if (key === "effect-pattern-size") return { "data-background-effect": "grid" };
  if (key.startsWith("effect-mask-")) return { "data-mask": "feathered" };
  return undefined;
}
