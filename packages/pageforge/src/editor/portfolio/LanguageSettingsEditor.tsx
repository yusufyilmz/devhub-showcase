"use client";
import { languages } from "@internal/types";
import { LanguageSettingsEditor as LanguageControls } from "@mydevstudio/ui/portfolio/controls";

import type { PortfolioEditorProps } from "./types";
export function LanguageSettingsEditor({ profile, onChange }: PortfolioEditorProps) {
  return (
    <LanguageControls
      cv={profile.cvLanguage ?? "en"}
      languages={languages}
      onCvChange={(cvLanguage) => onChange({ ...profile, cvLanguage })}
      onPortfolioChange={(portfolioLanguage) => onChange({ ...profile, portfolioLanguage })}
      portfolio={profile.portfolioLanguage ?? "en"}
    />
  );
}
