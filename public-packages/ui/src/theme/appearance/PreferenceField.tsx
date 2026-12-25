"use client";

import "./appearance-options.css";

import { RotateCcw, Star } from "lucide-react";

import { Button } from "../../actions/button";
import { ColorPicker, PalettePicker, PortfolioThemePicker, paletteOptions } from "../pickers";
import {
  type AppearanceText,
  appearanceText,
  useAppearanceText,
} from "../provider/labels/appearance-config-context";
import { type AppearanceTile, appearanceOptions, isAppearanceValue } from "../variables";
import type { ControlledAppearanceOptionsProps } from "./ControlledAppearanceOptions";

export function themePalette(mode: "light" | "dark", text: AppearanceText = appearanceText()) {
  return [
    { color: "var(--primary)", label: text.defaultOption, value: "" as const },
    ...appearanceOptions.theme.map((theme) => ({
      color: "var(--primary)",
      label: text.name(theme, "theme"),
      mode,
      theme,
      value: theme,
    })),
  ];
}

/** The text drawn inside a choice tile; CSS does the rest from the data attributes. */
function sampleText(key: AppearanceTile, value: string) {
  if (!value || key === "icon-color" || key === "companion" || key === "effect-intensity")
    return "";
  if (
    ["theme", "portfolio-theme", "font", "font-size", "weight", "tracking", "line-height"].includes(
      key,
    )
  )
    return "Aa";
  return "▰ ▰";
}

type FieldProps = {
  preference: AppearanceTile;
  selectedValue?: string;
  onValueChange: ControlledAppearanceOptionsProps["onValueChange"];
};

/** One tile per value, each previewing that value on itself. */
function TileField({ preference, selectedValue, onValueChange }: FieldProps) {
  const text = useAppearanceText();
  const label = text.name(preference);
  const attribute = preference === "container" ? "container-size" : preference;
  return (
    <fieldset className="appearance-group">
      <legend>{label}</legend>
      <div className="appearance-options" data-options={preference}>
        {(["", ...appearanceOptions[preference]] as const).map((value) => (
          <Button
            aria-label={`${label}: ${value ? text.name(value, preference) : text.pageDefault}`}
            aria-pressed={(selectedValue ?? "") === value}
            className="appearance-choice"
            key={value}
            onClick={() => {
              if (!value) onValueChange(preference, undefined);
              else if (isAppearanceValue(preference, value)) onValueChange(preference, value);
            }}
            type="button"
            variant="unstyled"
          >
            <span
              aria-hidden="true"
              className="appearance-sample"
              {...(value && { [`data-${attribute}`]: value })}
              data-elevation={value && preference === "effect-intensity" ? "glow" : undefined}
              data-kind={preference}
              data-sample={sampleText(preference, value)}
              data-value={value}
            >
              {!value && <RotateCcw className="size-4" />}
              {preference === "icon-color" && value && <Star className="size-4" />}
            </span>
            <span className="appearance-label">
              {value ? text.name(value, preference) : text.defaultOption}
            </span>
          </Button>
        ))}
      </div>
    </fieldset>
  );
}

/** The control for one setting: a picker for colors and themes, tiles for the rest. */
export function PreferenceField({
  builder,
  mode,
  ...field
}: FieldProps & { builder: boolean; mode: "light" | "dark" }) {
  const { preference, selectedValue, onValueChange } = field;
  const text = useAppearanceText();
  const label = text.name(preference);
  if (preference === "theme") {
    return (
      <PalettePicker
        label={label}
        onChange={(value) => onValueChange("theme", value || undefined)}
        options={themePalette(mode, text)}
        value={isAppearanceValue("theme", selectedValue) ? selectedValue : ""}
        variant="theme"
      />
    );
  }
  if (preference === "portfolio-theme") {
    return (
      <PortfolioThemePicker
        allowInherited
        onValueChange={(value) => onValueChange(preference, value)}
        title={builder ? text.portfolioThemes : label}
        value={isAppearanceValue(preference, selectedValue) ? selectedValue : undefined}
      />
    );
  }
  if (builder && preference === "brand") {
    const brands = paletteOptions(appearanceOptions.brand).map((option) => ({
      ...option,
      label: text.name(option.value, preference),
    }));
    return (
      <PalettePicker
        label={label}
        onChange={(value) => onValueChange("brand", value || undefined)}
        options={[
          { color: "var(--primary)", label: text.defaultOption, value: "" as const },
          ...brands,
        ]}
        value={isAppearanceValue("brand", selectedValue) ? selectedValue : ""}
      />
    );
  }
  if (preference === "brand" || preference === "companion") {
    return (
      <ColorPicker
        className="appearance-palette"
        mode={mode}
        onChange={(value) => onValueChange(preference, value)}
        preference={preference}
        value={isAppearanceValue(preference, selectedValue) ? selectedValue : undefined}
      />
    );
  }
  return <TileField {...field} />;
}
