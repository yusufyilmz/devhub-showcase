"use client";

import "./theme-toggle.css";

import { DialogContent } from "../../overlays/dialog";
import { AppearanceOptions } from "../../theme/appearance/AppearanceOptions";
import { useAppearanceText } from "../../theme/appearance/appearance-config-context";
import type { CompanionSettingsLabels } from "../../theme/appearance/CompanionSettings";

export function PortfolioAppearanceDialogContent({
  companionLabels,
}: {
  companionLabels?: CompanionSettingsLabels;
}) {
  const text = useAppearanceText();
  return (
    <DialogContent
      bodyClassName="min-h-0 overflow-y-auto rounded-none bg-none p-0"
      className="portfolio-appearance-dialog"
      closeLabel={text.close}
      description={text.dialogDescription}
      title={text.dialogTitle}
    >
      <AppearanceOptions companionLabels={companionLabels} />
    </DialogContent>
  );
}
