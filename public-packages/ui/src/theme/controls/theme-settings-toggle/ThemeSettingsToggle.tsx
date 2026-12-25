"use client";

import "./theme-settings.css";

import { useId, useState } from "react";

import { Moon, Palette, Sun, SwatchBook } from "lucide-react";

import { Button } from "../../../actions/button";
import { Dialog, DialogContent, DialogTrigger } from "../../../overlays/dialog";
import { AppearanceOptions } from "../../appearance";
import type { CompanionSettingsLabels } from "../../appearance/CompanionSettings";
import { ThemeContext, useThemeControls } from "../../providers";
import { useAppearanceText } from "../../providers/labels/appearance-config-context";

export type ThemeSettingsToggleOptions = {
  companionLabels?: CompanionSettingsLabels;
  labels?: { light: string; dark: string };
};

/** Open quick theme actions and the appearance settings dialog. */
export function ThemeSettingsToggle({
  companionLabels,
  labels: hostLabels,
}: ThemeSettingsToggleOptions) {
  const controls = useThemeControls();
  const text = useAppearanceText();
  const labels = hostLabels ?? { dark: text.darkTheme, light: text.lightTheme };
  const { mode, toggle } = controls;
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const actionsId = useId();

  return (
    <ThemeContext.Provider value={controls}>
      <Dialog onOpenChange={setOpen} open={open}>
        <div className="appearance-launcher" data-expanded={expanded || undefined}>
          <Button
            aria-controls={actionsId}
            aria-expanded={expanded}
            aria-label={text.appearanceControls}
            className="theme-toggle pr-0.5"
            onClick={() => setExpanded((value) => !value)}
            presentation="icon"
            type="button"
          >
            <Palette size={18} />
          </Button>
          <div className="appearance-quick-actions" id={actionsId}>
            <Button
              aria-label={mode === "dark" ? labels.light : labels.dark}
              className={"theme-toggle"}
              onClick={toggle}
              presentation="icon"
              title={mode === "dark" ? labels.light : labels.dark}
              type="button"
            >
              {mode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            <DialogTrigger asChild>
              <Button
                aria-label={text.themeSettings}
                className="theme-toggle"
                presentation="icon"
                type="button"
              >
                <SwatchBook aria-hidden="true" size={18} />
              </Button>
            </DialogTrigger>
          </div>
        </div>

        <DialogContent
          bodyClassName="min-h-0 overflow-y-auto rounded-none bg-none p-0"
          className="portfolio-appearance-dialog"
          closeLabel={text.close}
          description={text.dialogDescription}
          title={text.dialogTitle}
        >
          <AppearanceOptions companionLabels={companionLabels} />
        </DialogContent>
      </Dialog>
    </ThemeContext.Provider>
  );
}
