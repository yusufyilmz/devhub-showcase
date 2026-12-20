import type { PageForgeSectionTheme as Theme } from "@shared/types/page";
import { getPortfolioThemeAppearance } from "@shared/types/portfolio/themes";
import { interfaceThemePresets } from "@shared/ui/theme/appearance";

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
