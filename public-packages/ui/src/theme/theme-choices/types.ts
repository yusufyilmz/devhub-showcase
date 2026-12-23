import type { CSSProperties } from "react";

type Option<Value extends string> = {
  value: Value;
  label: string;
  /** Set on the sample or swatch, for example data-portfolio-theme to paint it from a theme. */
  attributes?: Readonly<Record<`data-${string}`, string>>;
};

export type ThemeChoicesProps<Value extends string = string> = {
  label: string;
  value: Value;
  onValueChange: (value: Value) => void;
} & (
  | {
      variant?: "tile";
      options: readonly (Option<Value> & { description?: string; sampleStyle?: CSSProperties })[];
    }
  | {
      variant: "swatch";
      options: readonly (Option<Value> & { color: string })[];
    }
);
