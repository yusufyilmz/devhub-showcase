import type { CSSProperties } from "react";

import { themeOptions } from "@shared/config/theme";
import { getPortfolioThemeVariables, getThemePalette, portfolioThemes } from "@shared/types";

export const preferenceGroups = (
  Object.keys(themeOptions) as Array<keyof typeof themeOptions>
).filter((key) => key !== "accent" && key !== "mode");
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
export const appearanceSections = [
  {
    keys: ["theme", "portfolio-theme", "brand", "icon-color", "companion", "gradient"] as const,
    label: "Color",
  },
  {
    keys: ["font", "weight", "tracking"] as const,
    label: "Font",
  },
  {
    keys: ["font-size", "line-height", "scale", "spacing", "radius", "container"] as const,
    label: "Size",
  },
  {
    keys: ["border", "shadow", "blur", "opacity"] as const,
    label: "Surface",
  },
  {
    keys: ["animation", "transition", "perspective"] as const,
    label: "Motion",
  },
] as const;
export const appearanceLabel = (value: string) =>
  preferenceNames[value] ?? (value.charAt(0).toUpperCase() + value.slice(1)).replaceAll("-", " ");
export function appearanceSample(key: string, value: string) {
  if (!value) return "↺";
  if (key === "accent" || key === "brand" || key === "companion") return "";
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
