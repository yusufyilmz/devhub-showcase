"use client";

import { useState } from "react";

import type { ColorMode } from "@internal/types/portfolio/themes";
import { Button } from "@mystudio/ui/button";
import { Card } from "@mystudio/ui/card";
import { PalettePicker } from "@mystudio/ui/palette-picker";
import { SectionHeading } from "@mystudio/ui/section-heading";
import { SelectField, SelectItem } from "@mystudio/ui/select";
import { PortfolioThemePicker } from "@mystudio/ui/theme-picker";

import { ThemePreview } from "./ThemePreview";
import { type AppearanceControlsProps, type AppearanceSelection, accentOptions } from "./types";

/** The controls, without knowing where the profile is saved. */
export function AppearanceControls({
  value: appearance,
  sample,
  onChange,
  children,
}: AppearanceControlsProps) {
  const [previewMode, setPreviewMode] = useState<ColorMode>(
    appearance.defaultTheme === "light" ? "light" : "dark",
  );
  const update = (change: Partial<AppearanceSelection>) => onChange({ ...appearance, ...change });
  return (
    <section aria-labelledby="portfolio-appearance" className="grid min-w-0 gap-md">
      <SectionHeading
        description="Choose the feel of your portfolio. Layout, language and CV format stay independent."
        eyebrow="Set the mood"
        id="portfolio-appearance"
        level={2}
        title="Appearance"
      />
      <Card className="grid min-w-0 gap-md p-md md:p-lg" interaction="static" layout="custom">
        <PortfolioThemePicker
          onValueChange={(theme) => {
            if (theme) update({ theme });
          }}
          title="Portfolio theme"
          value={appearance.theme ?? "studio"}
        />
        <div className="grid min-w-0 gap-md md:grid-cols-2">
          <SelectField
            label="Default color mode"
            onValueChange={(value) => {
              update({ defaultTheme: value as typeof appearance.defaultTheme });
              setPreviewMode(value === "light" ? "light" : "dark");
            }}
            value={appearance.defaultTheme}
          >
            <SelectItem value="dark">Dark</SelectItem>
            <SelectItem value="light">Light</SelectItem>
            <SelectItem value="system">Match device</SelectItem>
          </SelectField>
          <PalettePicker
            label="Accent color"
            onChange={(accent) => update({ accent })}
            options={accentOptions.map((option) => ({
              ...option,
              attributes: { "data-preview-accent": option.value },
              color: `rgb(var(--portfolio-accent-${previewMode}))`,
            }))}
            value={appearance.accent}
            variant="chip"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-md">
          <h3 className="text-lg font-semibold">Try it with your story</h3>
          <fieldset className="flex flex-wrap gap-xs">
            <legend className="sr-only">Preview color mode</legend>
            {(["light", "dark"] as const).map((mode) => (
              <Button
                aria-pressed={previewMode === mode}
                key={mode}
                onClick={() => setPreviewMode(mode)}
                size="sm"
                type="button"
                variant={previewMode === mode ? "default" : "outline"}
              >
                Preview {mode}
              </Button>
            ))}
          </fieldset>
        </div>
        <ThemePreview appearance={appearance} mode={previewMode} sample={sample} />
        <p className="text-xs leading-relaxed text-muted-foreground">
          Preview controls only change this example. Save changes to apply your theme, accent and
          default mode to your portfolio. Visitors can still choose light or dark mode for
          themselves. Your PDF keeps its own layout and the selected accent.
        </p>
      </Card>
      {children}
    </section>
  );
}
