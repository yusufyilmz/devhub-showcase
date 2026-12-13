"use client";

import "./theme-toggle.css";

import { useContext, useId, useState } from "react";

import { Moon, Palette, Sun, SwatchBook } from "lucide-react";

import { IconButton } from "../../actions";
import { Dialog, DialogTrigger } from "../../overlays/dialog";
import { ThemeContext } from "../theme-provider/theme-context";
import type { ThemeToggleOptions } from "../types";
import { PortfolioAppearanceDialogContent } from "./PortfolioAppearanceDialogContent";

export function ThemeToggle({
  labels = { dark: "Switch to dark theme", light: "Switch to light theme" },
}: ThemeToggleOptions) {
  const { mode, toggle } = useContext(ThemeContext);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const actionsId = useId();
  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <div className="appearance-launcher" data-expanded={expanded || undefined}>
        <IconButton
          aria-controls={actionsId}
          aria-expanded={expanded}
          aria-label="Appearance controls"
          className="theme-toggle pr-0.5"
          onClick={() => setExpanded((value) => !value)}
          type="button"
        >
          <Palette size={18} />
        </IconButton>
        <div className="appearance-quick-actions" id={actionsId}>
          <IconButton
            aria-label={mode === "dark" ? labels.light : labels.dark}
            className={"theme-toggle"}
            onClick={toggle}
            title={mode === "dark" ? labels.light : labels.dark}
            type="button"
          >
            {mode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </IconButton>
          <DialogTrigger asChild>
            <IconButton aria-label="Theme settings" className="theme-toggle" type="button">
              <SwatchBook aria-hidden="true" size={18} />
            </IconButton>
          </DialogTrigger>
        </div>
      </div>
      <PortfolioAppearanceDialogContent />
    </Dialog>
  );
}
