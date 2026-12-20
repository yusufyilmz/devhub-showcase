"use client";

import "./theme-toggle.css";

import { Button } from "../../actions/button";
import { DialogContent } from "../../overlays/dialog";
import { AppearanceOptions } from "../../theme/appearance/AppearanceOptions";
import type { CompanionSettingsLabels } from "../../theme/appearance/CompanionSettings";
import { useThemeControls } from "./theme-context";

export function PortfolioAppearanceDialogContent({
  companionLabels,
}: {
  companionLabels?: CompanionSettingsLabels;
}) {
  const { preferences } = useThemeControls();
  return (
    <DialogContent
      actions={
        <Button onClick={() => preferences.setValues({})} type="button" variant="outline">
          Reset appearance
        </Button>
      }
      bodyClassName="min-h-0 overflow-y-auto rounded-none bg-none p-0"
      className="portfolio-appearance-dialog"
      description="Choose your colors, typography and space. Sign in to sync your preferences across devices."
      title="Make yourself at home"
    >
      <AppearanceOptions companionLabels={companionLabels} />
    </DialogContent>
  );
}
