"use client";
import { getPortfolioCopy } from "@internal/types";
import { AppearanceEditor as AppearanceControls } from "@mydevstudio/ui/portfolio/appearance";

import type { PortfolioEditorProps } from "../types";
import { HeroSettingsEditor } from "./HeroSettingsEditor";

export function AppearanceEditor({ profile, onChange }: PortfolioEditorProps) {
  return (
    <AppearanceControls
      onChange={(appearance) => onChange({ ...profile, appearance })}
      sample={{
        experienceLabel: getPortfolioCopy(profile.portfolioLanguage).experience,
        location: profile.location,
        name: profile.name,
        position: profile.experiences[0]?.position,
        summary: profile.summary,
        title: profile.title,
      }}
      value={profile.appearance ?? { accent: "cyan", defaultTheme: "dark" }}
    >
      <HeroSettingsEditor onChange={onChange} profile={profile} />
    </AppearanceControls>
  );
}
