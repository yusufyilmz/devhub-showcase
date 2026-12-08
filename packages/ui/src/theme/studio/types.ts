import type { ColorMode, PortfolioProfile, PortfolioTheme } from "@shared/types";

export type Accent = NonNullable<PortfolioProfile["appearance"]>["accent"];

export type ThemePickerOptions = {
  description?: string;
  heading?: string;
  value: PortfolioTheme;
  accent: Accent;
  mode: ColorMode;
  onChange: (value: PortfolioTheme) => void;
};

export type ThemePreviewOptions = { profile: PortfolioProfile; mode: ColorMode };

export type AppearanceEditorOptions = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};
