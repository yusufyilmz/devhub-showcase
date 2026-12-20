import type { PageForgeSectionTheme as Theme } from "@internal/types/page";
import { getPortfolioThemeAppearance } from "@internal/types/portfolio/themes";
import { interfaceThemePresets } from "@mydevstudio/ui/theme/appearance";

export function presetValues(theme: Theme): Theme {
  const portfolio = theme["portfolio-theme"];
  return {
    ...(theme.theme && interfaceThemePresets[theme.theme]),
    ...(portfolio && getPortfolioThemeAppearance(portfolio)),
  };
}

export function resetThemeSetting(theme: Theme, key: keyof Theme) {
  const { [key]: _removed, ...rest } = theme;
  return rest;
}

export function scopeProps(value: Theme = {}) {
  const { mode, brand, theme, ...overrides } = value;
  const preset = overrides["portfolio-theme"];
  const appearance = preset ? { ...getPortfolioThemeAppearance(preset), ...overrides } : overrides;
  return { appearance, brand, mode: mode === "system" ? undefined : mode, theme };
}
