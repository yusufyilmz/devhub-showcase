import type { CSSProperties } from "react";

type Option<Value extends string> = { value: Value; label: string };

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
