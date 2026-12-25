"use client";

import { cn } from "../../styles/cn";
import { PalettePicker, type PalettePickerProps } from "../../theme/pickers";

const looks = [
  { color: "var(--clr-copper-14)", label: "Warm", value: "warm" },
  { color: "var(--clr-emerald-600)", label: "Fresh", value: "fresh" },
  { color: "rgb(var(--clr-platform-light-primary-rgb))", label: "Calm", value: "calm" },
  { color: "var(--clr-violet-600)", label: "Violet", value: "violet" },
  { color: "var(--clr-gray-1200)", label: "Mono", value: "mono" },
] as const;

export type Look = (typeof looks)[number]["value"];
export type LookPickerProps = Pick<PalettePickerProps<Look>, "className" | "onChange" | "value"> & {
  label?: string;
};

export function isLook(value: unknown): value is Look {
  return looks.some((look) => look.value === value);
}

/** Choose one of five reusable portfolio looks. */
export function LookPicker({ label = "Look", ...props }: LookPickerProps) {
  return (
    <PalettePicker
      {...props}
      className={cn("shadow-md", props.className)}
      label={label}
      options={looks}
      variant="swatch"
    />
  );
}
