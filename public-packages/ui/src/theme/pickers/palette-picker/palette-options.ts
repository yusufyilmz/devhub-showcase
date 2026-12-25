import { appearanceLabel } from "../../variables";

export const paletteOptions = <T extends string>(values: readonly T[]) =>
  values.map((value) => ({
    color:
      value === "white"
        ? "var(--clr-white)"
        : `var(--palette-${value}-primary, var(--clr-${value}-600, var(--primary)))`,
    label: appearanceLabel(value),
    value,
  }));
