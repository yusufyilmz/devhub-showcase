"use client";

import "./theme-choices.css";

import type { CSSProperties } from "react";

import { ToggleGroup, ToggleGroupItem } from "../../../actions/toggle-group";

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

/** Controlled theme samples or accent swatches. Selecting the current option keeps it active. */
export function ThemeChoices<Value extends string>(props: ThemeChoicesProps<Value>) {
  const { label, onValueChange, options, value } = props;

  return (
    <ToggleGroup
      aria-label={label}
      className={
        props.variant === "swatch"
          ? "flex flex-wrap gap-sm border-0 bg-transparent p-0"
          : "grid w-full grid-cols-1 gap-sm border-0 bg-transparent p-0 sm:grid-cols-2"
      }
      onValueChange={(next) => {
        const selected = options.find((option) => option.value === next);
        if (selected) onValueChange(selected.value);
      }}
      type="single"
      value={value}
    >
      {options.map((option) =>
        "color" in option ? (
          <ToggleGroupItem
            {...option.attributes}
            aria-label={option.label}
            className="theme-choices-swatch"
            key={option.value}
            style={{ background: option.color }}
            value={option.value}
          />
        ) : (
          <ToggleGroupItem
            aria-label={option.label}
            className="theme-choices-tile"
            key={option.value}
            value={option.value}
          >
            <span
              {...option.attributes}
              aria-hidden="true"
              className="theme-choices-sample"
              style={option.sampleStyle}
            >
              Aa
            </span>
            <span className="grid gap-0.5 text-left">
              <strong>{option.label}</strong>
              {option.description && <small>{option.description}</small>}
            </span>
          </ToggleGroupItem>
        ),
      )}
    </ToggleGroup>
  );
}
