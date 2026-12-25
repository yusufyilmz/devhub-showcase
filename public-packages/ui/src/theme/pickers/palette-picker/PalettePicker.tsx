"use client";

import "./palette-picker.css";

import { useId } from "react";

import { Check, RotateCcw } from "lucide-react";

import { Button } from "../../../actions/button";
import { Input } from "../../../forms/input";
import { Label } from "../../../forms/label";
import { cn } from "../../../styles/cn";
import { useAppearanceText } from "../../providers/labels/appearance-config-context";
import { type AppearanceValue, interfaceThemePresets } from "../../variables";

type PaletteOption<Value extends string> = {
  /** Set on the color dot, for example data-preview-accent so CSS can supply the color. */
  attributes?: Readonly<Record<`data-${string}`, string>>;
  color: string;
  label: string;
  value: Value;
  brand?: string;
  mode?: string;
  theme?: AppearanceValue<"theme">;
};

export type PalettePickerProps<Value extends string = string> = {
  className?: string;
  label: string;
  onChange: (value: Value) => void;
  options: readonly PaletteOption<Value>[];
  value: Value;
  variant?: "tile" | "theme" | "chip" | "swatch";
};

function PalettePreview({ option }: { option: PaletteOption<string> }) {
  const preset = option.theme && interfaceThemePresets[option.theme];
  return (
    <>
      <span
        aria-hidden="true"
        className="palette-preview"
        data-brand={option.brand}
        data-font={preset?.font}
        data-mode={option.mode}
        data-radius={preset?.radius}
        data-shadow={preset?.shadow}
        data-theme={option.theme}
        data-value={option.value}
      >
        {option.value ? (
          <>
            <span data-sample="Aa" />
            <i style={{ backgroundColor: option.color }} />
          </>
        ) : (
          <RotateCcw className="size-4" />
        )}
      </span>
      <span className="wrap-anywhere">{option.label}</span>
    </>
  );
}

export function PalettePicker<Value extends string>({
  className,
  label,
  onChange,
  options,
  value,
  variant = "tile",
}: PalettePickerProps<Value>) {
  const name = useId();
  const { pageDefault } = useAppearanceText();
  if (variant === "theme" || variant === "tile") {
    return (
      <fieldset
        className={cn("palette-picker", className)}
        data-slot="palette-picker"
        data-variant={variant}
      >
        <legend>{label}</legend>
        <div className="palette-grid">
          {options.map((option) =>
            variant === "theme" ? (
              <Button
                aria-label={`${label}: ${option.value ? option.label : pageDefault}`}
                aria-pressed={option.value === value}
                className="palette-tile"
                key={option.value}
                onClick={() => onChange(option.value)}
                type="button"
                variant="unstyled"
              >
                <PalettePreview option={option} />
              </Button>
            ) : (
              <Label className="relative grid min-w-0" key={option.value} unstyled>
                <Input
                  checked={value === option.value}
                  className="sr-only"
                  name={name}
                  onChange={() => onChange(option.value)}
                  type="radio"
                  unstyled
                  value={option.value}
                />
                <span className="palette-tile" data-selected={option.value === value}>
                  <PalettePreview option={option} />
                </span>
              </Label>
            ),
          )}
        </div>
      </fieldset>
    );
  }
  return (
    <fieldset
      className={cn(
        "grid min-w-0 gap-sm rounded-lg border border-border bg-card p-md text-card-foreground",
        className,
      )}
      data-slot="palette-picker"
      data-variant={variant}
    >
      <legend className="float-left w-full text-base font-semibold">{label}</legend>
      <div className={cn("flex flex-wrap", variant === "chip" ? "gap-xs" : "gap-1")}>
        {options.map((option) => (
          <Label className="relative block min-w-0 max-w-full" key={option.value} unstyled>
            <Input
              checked={value === option.value}
              className="peer sr-only"
              name={name}
              onChange={() => onChange(option.value)}
              type="radio"
              unstyled
              value={option.value}
            />
            <span
              className={cn(
                "group flex cursor-pointer items-center text-sm text-muted-foreground peer-checked:text-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring",
                variant === "chip"
                  ? "min-h-9 gap-xs rounded-md border border-border bg-background px-sm py-1 text-foreground hover:bg-muted peer-checked:border-primary peer-checked:ring-1 peer-checked:ring-primary"
                  : "w-14 max-w-full flex-col gap-1 rounded-md py-1 peer-checked:font-medium",
              )}
              data-selected={value === option.value}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid shrink-0 place-items-center rounded-full border border-border",
                  variant === "chip"
                    ? "size-4 border-border/60"
                    : "size-12 p-1 group-data-[selected=true]:border-2 group-data-[selected=true]:border-foreground",
                )}
              >
                <span
                  {...option.attributes}
                  className="grid size-full place-items-center rounded-full"
                  data-brand={option.brand}
                  data-mode={option.brand ? option.mode : undefined}
                  data-preview-palette={variant === "swatch" ? option.brand : undefined}
                  style={{ backgroundColor: option.color }}
                >
                  {variant === "swatch" && value === option.value && (
                    <Check className="size-4 text-white drop-shadow-sm" strokeWidth={2.5} />
                  )}
                </span>
              </span>
              <span className="min-w-0 wrap-break-word text-center">{option.label}</span>
            </span>
          </Label>
        ))}
      </div>
    </fieldset>
  );
}
