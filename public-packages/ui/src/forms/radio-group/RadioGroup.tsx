"use client";

import { type ComponentProps, createContext } from "react";

import { RadioGroup as RadioGroupPrimitive } from "radix-ui";

import { cn } from "../../styles/cn";
import { radioControlClassName } from "./styles";

// A labelled RadioButton uses the same Radix item as custom group content.
export const RadioGroupContext = createContext<Pick<RadioGroupProps, "aria-invalid"> | null>(null);

export type RadioGroupProps = ComponentProps<typeof RadioGroupPrimitive.Root>;

/** Group radio options so one choice is active at a time. */
export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupContext.Provider value={{ "aria-invalid": props["aria-invalid"] }}>
      <RadioGroupPrimitive.Root
        className={cn("grid gap-sm", className)}
        data-slot="radio-group"
        {...props}
      />
    </RadioGroupContext.Provider>
  );
}

export type RadioGroupItemProps = ComponentProps<typeof RadioGroupPrimitive.Item>;

/** Build a custom option with a separate label. Use RadioButton for labelled choices. */
export function RadioGroupItem({ className, ...props }: RadioGroupItemProps) {
  return (
    <RadioGroupPrimitive.Item
      className={cn(
        radioControlClassName,
        "peer relative disabled:opacity-50 data-[state=checked]:border-primary",
        className,
      )}
      data-slot="radio-group-item"
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        className="absolute inset-0 flex items-center justify-center"
        data-slot="radio-group-indicator"
      >
        <span className="size-2 rounded-full bg-primary forced-colors:bg-[CanvasText]" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}
