"use client";

import { useState } from "react";

import { type ColorMode, type PortfolioProfile, portfolioAccents } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { PalettePicker } from "@mydevstudio/ui/palette-picker";
import { SectionHeading } from "@mydevstudio/ui/section-heading";
import { ThemePicker } from "@mydevstudio/ui/theme-picker";

import { SelectField } from "../PortfolioFields";
import { HeroSettingsEditor } from "./HeroSettingsEditor";
import { ThemePreview } from "./ThemePreview";
import type { AppearanceEditorOptions } from "./types";

const accentOptions = [
  { label: "Ocean cyan", value: "cyan" },
  { label: "Soft violet", value: "violet" },
  { label: "Fresh emerald", value: "emerald" },
] as const;

export function AppearanceEditor({ profile, onChange }: AppearanceEditorOptions) {
  const appearance = profile.appearance ?? {
    accent: "cyan",
    defaultTheme: "dark",
  };
  const [previewMode, setPreviewMode] = useState<ColorMode>(
    appearance.defaultTheme === "light" ? "light" : "dark",
  );
  const update = (change: Partial<NonNullable<PortfolioProfile["appearance"]>>) =>
    onChange({ ...profile, appearance: { ...appearance, ...change } });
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
        <ThemePicker
          onValueChange={(theme) => {
            if (theme) update({ theme });
          }}
          title="Portfolio theme"
          value={appearance.theme ?? "studio"}
        />
        <div className="grid min-w-0 gap-md md:grid-cols-2">
          <SelectField
            label="Default color mode"
            onChange={(value) => {
              update({ defaultTheme: value as typeof appearance.defaultTheme });
              setPreviewMode(value === "light" ? "light" : "dark");
            }}
            value={appearance.defaultTheme}
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
            <option value="system">Match device</option>
          </SelectField>
          <PalettePicker
            label="Accent color"
            onChange={(accent) => update({ accent })}
            options={accentOptions.map((option) => ({
              ...option,
              color: `rgb(${portfolioAccents[option.value][previewMode]})`,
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
        <ThemePreview mode={previewMode} profile={profile} />
        <p className="text-xs leading-relaxed text-muted-foreground">
          Preview controls only change this example. Save changes to apply your theme, accent and
          default mode to your portfolio. Visitors can still choose light or dark mode for
          themselves. Your PDF keeps its own layout and the selected accent.
        </p>
      </Card>
      <HeroSettingsEditor onChange={onChange} profile={profile} />
    </section>
  );
}
