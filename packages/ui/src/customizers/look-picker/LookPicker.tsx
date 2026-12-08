"use client";

import { portfolioAccents } from "@shared/types";

import type { PalettePickerProps } from "../customizers/types";
import { PalettePicker } from "../theme-customizer/PalettePicker";

const looks = [
  { color: "var(--clr-copper-14)", label: "Warm", value: "warm" },
  { color: "var(--clr-emerald-600)", label: "Fresh", value: "fresh" },
  { color: `rgb(${portfolioAccents.cyan.light})`, label: "Calm", value: "calm" },
  { color: "var(--clr-violet-600)", label: "Violet", value: "violet" },
  { color: "var(--clr-gray-100)", label: "Mono", value: "mono" },
] as const;

export type Look = (typeof looks)[number]["value"];
export type LookPickerProps = Pick<PalettePickerProps<Look>, "className" | "onChange" | "value"> & {
  label?: string;
};

export function isLook(value: unknown): value is Look {
  return looks.some((look) => look.value === value);
}

export function LookPicker({ label = "Look", ...props }: LookPickerProps) {
  return <PalettePicker {...props} label={label} options={looks} />;
}
