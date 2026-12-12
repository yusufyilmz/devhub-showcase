"use client";

import "./theme-toggle.css";

import { useThemeStore } from "@shared/runtime/user";

import { Button } from "../../actions/button";
import { DialogContent, DialogDescription, DialogTitle } from "../../overlays/dialog";
import { AppearanceOptions } from "../appearance-options/AppearanceOptions";

export function PortfolioAppearanceDialogContent() {
  return (
    <DialogContent className="appearance-dialog" data-slot="portfolio-appearance-dialog">
      <header>
        <DialogTitle>Make yourself at home</DialogTitle>
        <DialogDescription>
          Choose your colors, typography and space. Sign in to sync your preferences across devices.
        </DialogDescription>
      </header>
      <AppearanceOptions />
      <Button
        onClick={() => useThemeStore.setState({ themePreferences: {} })}
        type="button"
        variant="outline"
      >
        Reset appearance
      </Button>
    </DialogContent>
  );
}
