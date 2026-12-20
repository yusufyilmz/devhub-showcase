"use client";

import "./theme-toggle.css";

import { DialogContent } from "../../overlays/dialog";
import { AppearanceOptions } from "../../theme/appearance/AppearanceOptions";
import type { CompanionSettingsLabels } from "../../theme/appearance/CompanionSettings";

export function PortfolioAppearanceDialogContent({
  companionLabels,
}: {
  companionLabels?: CompanionSettingsLabels;
}) {
  return (
    <DialogContent
      bodyClassName="min-h-0 overflow-y-auto rounded-none bg-none p-0"
      className="portfolio-appearance-dialog"
      description="Choose your colors, typography and space. Sign in to sync your preferences across devices."
      title="Make yourself at home"
    >
      <AppearanceOptions companionLabels={companionLabels} />
    </DialogContent>
  );
}
