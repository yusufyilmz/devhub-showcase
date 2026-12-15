"use client";

import { ToggleGroup as Primitive } from "radix-ui";

import { cn } from "@shared/theme/cn";

import { toggleBase } from "../toggle/styles";
import type { ToggleGroupItemProps, ToggleGroupProps } from "./types";

/** Single groups allow clearing the active option. Multiple groups toggle independently. */
export function ToggleGroup({
  className,
  size = "default",
  variant = "default",
  ...props
}: ToggleGroupProps) {
  return (
    <Primitive.Root
      className={cn(
        "group/toggle-group inline-flex w-fit min-w-0 max-w-full flex-wrap items-stretch gap-1 rounded-lg border border-border bg-card p-1",
        variant === "outline" && "bg-muted/55",
        props.disabled && "opacity-50",
        className,
      )}
      data-disabled={props.disabled || undefined}
      data-size={size}
      data-slot="toggle-group"
      data-variant={variant}
      {...props}
    />
  );
}

export function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
  return (
    <Primitive.Item
      className={cn(
        toggleBase,
        "min-h-9 flex-auto rounded-md px-sm py-1.5 text-center leading-snug wrap-anywhere text-foreground focus-visible:z-10 data-[state=on]:border-primary data-[state=on]:bg-muted",
        "group-data-disabled/toggle-group:disabled:opacity-100 group-data-[size=sm]/toggle-group:min-h-8 group-data-[size=lg]/toggle-group:min-h-10",
        className,
      )}
      data-slot="toggle-group-item"
      {...props}
    />
  );
}
