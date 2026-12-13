"use client";

import { useId } from "react";

import { cn } from "cn";
import { Check } from "lucide-react";

import { Input } from "../../forms/input";
import { Label } from "../../forms/label";

export type PalettePickerProps<Value extends string = string> = {
  className?: string;
  label: string;
  onChange: (value: Value) => void;
  options: readonly { color: string; label: string; value: Value; brand?: string; mode?: string }[];
  value: Value;
  variant?: "chip" | "swatch";
};

export function PalettePicker<Value extends string>({
  className,
  label,
  onChange,
  options,
  value,
  variant = "chip",
}: PalettePickerProps<Value>) {
  const name = useId();
  return (
    <fieldset
      className={cn(
        "grid min-w-0 gap-sm rounded-lg border border-border bg-card p-md text-card-foreground",
        className,
      )}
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
                  className="grid size-full place-items-center rounded-full"
                  data-brand={option.brand}
                  data-mode={option.brand ? option.mode : undefined}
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
