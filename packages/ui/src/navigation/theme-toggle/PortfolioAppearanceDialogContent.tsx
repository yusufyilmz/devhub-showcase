"use client";

import "./theme-toggle.css";

import { useThemeStore } from "@shared/runtime/user";

import { Button } from "../../actions/button";
import { AppearanceOptions } from "../../editors/appearance/AppearanceOptions";
import { DialogContent } from "../../overlays/dialog";

export function PortfolioAppearanceDialogContent() {
  return (
    <DialogContent
      actions={
        <Button
          onClick={() => useThemeStore.setState({ themePreferences: {} })}
          type="button"
          variant="outline"
        >
          Reset appearance
        </Button>
      }
      bodyClassName="min-h-0 overflow-y-auto rounded-none bg-none p-0"
      className="portfolio-appearance-dialog"
      description="Choose your colors, typography and space. Sign in to sync your preferences across devices."
      title="Make yourself at home"
    >
      <AppearanceOptions />
    </DialogContent>
  );
}
