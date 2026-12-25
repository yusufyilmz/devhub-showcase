"use client";

import type { ComponentProps } from "react";

import { Toggle as TogglePrimitive } from "radix-ui";

import { cn } from "../../styles/cn";
import { toggleBase, toggleSizes } from "./styles";

export type ToggleProps = Omit<ComponentProps<typeof TogglePrimitive.Root>, "onChange"> & {
  presentation?: "icon" | "label";
  size?: keyof typeof toggleSizes;
  variant?: "default" | "outline";
};

/** Switch one control on or off with `aria-pressed`. */
export function Toggle({
  presentation = "icon",
  size = "default",
  variant = "default",
  className,
  disabled,
  ...props
}: ToggleProps) {
  return (
    <TogglePrimitive.Root
      className={cn(
        toggleBase,
        toggleSizes[size],
        "data-[state=on]:border-primary/30 data-[state=on]:bg-primary/12 data-[state=on]:text-foreground",
        presentation === "label" ? "px-3 py-1 text-center leading-snug wrap-anywhere" : "shrink-0",
        variant === "outline" && "border-border/75",
        !disabled && "motion-press",
        className,
      )}
      data-size={size}
      data-slot="toggle"
      data-variant={variant}
      disabled={disabled}
      {...props}
    />
  );
}
