"use client";

import { useRootAttribute } from "../../../hooks/useRootAttribute";
import {
  type AppearanceText,
  useAppearanceText,
} from "../../providers/labels/appearance-config-context";
import { useThemeScopeValue } from "../../providers/theme-scope/theme-scope-context";
import {
  type AppearanceValue,
  appearanceOptions,
  companionAccent,
  isAppearanceValue,
} from "../../variables";
import { PalettePicker } from "../palette-picker/PalettePicker";

export type ColorPreference = "brand" | "companion";

export type ColorPickerProps<K extends ColorPreference = ColorPreference> = {
  className?: string;
  label?: string;
  /** Resolved appearance mode for brand previews. Defaults to the surrounding scope. */
  mode?: "light" | "dark";
  preference: K;
  /** An omitted value selects Default, inheriting the surrounding color. */
  value?: AppearanceValue<K>;
  onChange: (value: AppearanceValue<K> | undefined) => void;
};

function swatch(preference: ColorPreference, value: string, text: AppearanceText, mode?: string) {
  const label = text.name(value, preference);
  if (preference === "brand") {
    return { brand: value, color: "var(--primary)", label, mode, value };
  }
  return { color: companionAccent(value), label, value };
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
  const text = useAppearanceText();
  const scope = useThemeScopeValue();
  const rootMode = useRootAttribute("data-mode");
  const previewMode = mode ?? scope?.mode ?? rootMode ?? "light";
  return (
    <PalettePicker
      className={className}
      label={label ?? text.name(preference)}
      onChange={(next) => onChange(isAppearanceValue(preference, next) ? next : undefined)}
      options={[
        { color: "var(--primary)", label: text.defaultOption, value: "" },
        ...appearanceOptions[preference].map((color) =>
          swatch(preference, color, text, previewMode),
        ),
      ]}
      value={value ?? ""}
      variant="swatch"
    />
  );
}
