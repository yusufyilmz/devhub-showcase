import type { ColorMode, PortfolioProfile } from "@internal/types";

export type ThemePreviewOptions = { profile: PortfolioProfile; mode: ColorMode };

export type AppearanceEditorOptions = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};
