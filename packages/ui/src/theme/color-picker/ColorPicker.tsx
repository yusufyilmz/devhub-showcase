"use client";

import { appearanceOptions, isAppearanceValue } from "@shared/config/theme";

import { useRootAttribute } from "../../hooks/useRootAttribute";
import { appearanceLabel } from "../appearance/styles";
import { PalettePicker } from "../palette-picker";
import { useThemeScopeValue } from "../theme-scope/context";
import type { ColorPickerProps, ColorPreference } from "./types";

function swatch(preference: ColorPreference, value: string, mode?: string) {
  const label = appearanceLabel(value);
  if (preference === "brand") {
    return { brand: value, color: "var(--primary)", label, mode, value };
  }
  const color = value === "white" ? "var(--clr-white)" : `var(--clr-${value}-600)`;
  return { color, label, value };
}

/** Theme-aware brand and companion swatches with an inherited option. */
export function ColorPicker<K extends ColorPreference>({
  className,
  label,
  mode,
  onChange,
  preference,
  value,
}: ColorPickerProps<K>) {
  const scope = useThemeScopeValue();
  const rootMode = useRootAttribute("data-mode");
  const previewMode = mode ?? scope?.mode ?? rootMode ?? "light";
  return (
    <PalettePicker
      className={className}
      label={label ?? appearanceLabel(preference)}
      onChange={(next) => onChange(isAppearanceValue(preference, next) ? next : undefined)}
      options={[
        { color: "var(--primary)", label: "Default", value: "" },
        ...appearanceOptions[preference].map((color) => swatch(preference, color, previewMode)),
      ]}
      value={value ?? ""}
      variant="swatch"
    />
  );
}
