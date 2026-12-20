import type { ReactNode } from "react";

import type { HeroMedia, HeroSurfaceOptions } from "../../blocks/hero-surface";
import type {
  ColorMode,
  PortfolioAccentId,
  PortfolioTheme,
} from "../../theme/model/portfolio-themes";

export const accentOptions = [
  { label: "Ocean cyan", value: "cyan" },
  { label: "Soft violet", value: "violet" },
  { label: "Fresh emerald", value: "emerald" },
] as const satisfies readonly { label: string; value: PortfolioAccentId }[];

export type AppearanceSelection = {
  theme?: PortfolioTheme;
  accent: (typeof accentOptions)[number]["value"];
  defaultTheme: "system" | ColorMode;
};
export type ThemeSample = {
  location: string;
  name: string;
  title: string;
  summary: string;
  experienceLabel: string;
  position?: string;
};
export type AppearanceEditorProps = {
  value: AppearanceSelection;
  sample: ThemeSample;
  onChange: (value: AppearanceSelection) => void;
  children?: ReactNode;
};
export type HeroSettingsEditorProps = {
  hero?: HeroMedia;
  labels?: HeroSurfaceOptions["labels"];
  children: ReactNode;
  onChange: (change: Partial<HeroMedia>) => void;
  onClear: () => void;
  upload?: { accept: string; busy: boolean; error?: string | null; onSelect: (file: File) => void };
};
