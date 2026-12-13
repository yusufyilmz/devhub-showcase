import type { CSSProperties } from "react";

import { getPortfolioThemeVariables, getThemePalette, portfolioThemes } from "@shared/types";

const preferenceNames: Record<string, string> = {
  brand: "Palette",
  companion: "Companion",
  font: "Font",
  mono: "Monospace",
  "portfolio-theme": "Theme",
  radius: "Corners",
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
export function appearancePreviewStyle(key: string, value: string, index: number): CSSProperties {
  const colors = key === "brand" || key === "accent" || key === "companion";
  const swatch = value === "white" ? "var(--clr-white)" : `var(--clr-${value}-600, var(--primary))`;
  const theme =
    key === "portfolio-theme" ? portfolioThemes.find((item) => item.id === value) : undefined;
  const palette = theme ? getThemePalette(theme.id, theme.swatch) : undefined;
  const channel = (part: string) => `rgb(${part.replaceAll(" ", ", ")})`;
  return {
    "--preview-rank": index,
    ...(key === "theme" && value ? { background: "var(--card)", color: "var(--primary)" } : {}),
    ...(colors && value
      ? {
          background: key === "brand" ? `var(--palette-accent, ${swatch})` : swatch,
        }
      : {}),
    ...(palette && theme
      ? {
          background: channel(palette.surface),
          borderRadius: getPortfolioThemeVariables(theme.id)["--portfolio-radius"],
          color: channel(palette.text),
          fontFamily: getPortfolioThemeVariables(theme.id)["--portfolio-display"],
        }
      : {}),
    ...(key === "weight"
      ? {
          fontWeight: (
            { bold: 700, light: 300, medium: 500, normal: 400, semibold: 600 } as Record<
              string,
              number
            >
          )[value],
        }
      : {}),
    ...(key === "font-size" ? { fontSize: Math.min(12 + index * 2, 30) } : {}),
  } as CSSProperties;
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
