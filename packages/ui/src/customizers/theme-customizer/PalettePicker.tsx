"use client";

import { useId } from "react";

import { cn } from "cn";
import { Check } from "lucide-react";

import { Input } from "../../forms/input/input";
import { Label } from "../../forms/label/label";
import type { PalettePickerProps } from "../customizers/types";

export function PalettePicker<Value extends string>({
  className,
  label,
  onChange,
  options,
  value,
  variant = "swatch",
}: PalettePickerProps<Value>) {
  const name = useId();
  return (
    <fieldset className={cn("grid min-w-0 gap-sm", className)}>
      <legend className="mb-xs text-sm font-medium">{label}</legend>
      <div className={cn("flex flex-wrap", variant === "chip" ? "gap-xs" : "gap-1")}>
        {options.map((option) => (
          <Label className="relative block min-w-0 max-w-full" key={option.value}>
            <Input
              checked={value === option.value}
              className="peer sr-only"
              name={name}
              onChange={() => onChange(option.value)}
              type="radio"
              value={option.value}
            />
            <span
              className={cn(
                "group flex cursor-pointer items-center text-sm text-muted-foreground peer-checked:text-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring",
                variant === "chip"
                  ? "min-h-11 gap-xs rounded-md border border-border px-sm py-xs hover:bg-muted peer-checked:border-primary"
                  : "w-12 max-w-full flex-col gap-1 rounded-md py-1",
              )}
              data-selected={value === option.value}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid shrink-0 place-items-center rounded-full border border-border",
                  variant === "chip"
                    ? "size-4"
                    : "size-11 p-1 group-data-[selected=true]:border-2 group-data-[selected=true]:border-foreground",
                )}
              >
                <span
                  className="grid size-full place-items-center rounded-full"
                  style={{ backgroundColor: option.color }}
                >
                  {variant === "swatch" && value === option.value && (
                    <span className="grid size-5 place-items-center rounded-full bg-background text-foreground">
                      <Check className="size-3.5" />
                    </span>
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
