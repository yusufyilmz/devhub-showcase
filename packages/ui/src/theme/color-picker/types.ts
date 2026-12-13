import type { AppearanceValue } from "@shared/config/theme";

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
