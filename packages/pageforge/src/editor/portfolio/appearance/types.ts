import type { ColorMode, PortfolioProfile } from "@shared/types";

export type ThemePreviewOptions = { profile: PortfolioProfile; mode: ColorMode };

export type AppearanceEditorOptions = {
  profile: PortfolioProfile;
  onChange: (profile: PortfolioProfile) => void;
};
