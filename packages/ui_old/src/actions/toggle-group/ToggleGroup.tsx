"use client";

import React from "react";

import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";

import { toggleVariants } from "../toggle/Toggle";
import type { ToggleGroupItemOptions, ToggleGroupOptions } from "./types";

const ToggleGroupContext = React.createContext<VariantProps<typeof toggleVariants>>({
  size: "default",
  variant: "default",
});

function ToggleGroup({ className, variant, size, children, ...props }: ToggleGroupOptions) {
  return (
    <ToggleGroupPrimitive.Root
      className={cn(
        "group/toggle-group inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-border bg-card p-1 data-disabled:opacity-50 data-[variant=outline]:bg-muted/55",
        className,
      )}
      data-size={size}
      data-slot="toggle-group"
      data-variant={variant}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ size, variant }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
}

function ToggleGroupItem({ className, children, variant, size, ...props }: ToggleGroupItemOptions) {
  const context = React.useContext(ToggleGroupContext);

  return (
    <ToggleGroupPrimitive.Item
      className={cn(
        toggleVariants({
          size: context.size || size,
          variant: context.variant || variant,
        }),
        "h-auto min-h-9 max-w-full flex-1 rounded-md border-transparent px-sm py-1.5 text-center leading-snug wrap-anywhere whitespace-normal text-foreground focus-visible:z-10 data-[state=on]:border-primary data-[state=on]:bg-muted group-data-disabled/toggle-group:disabled:opacity-100 pointer-coarse:min-h-11 data-[size=sm]:min-h-8 data-[size=lg]:min-h-10",
        className,
      )}
      data-size={context.size || size}
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
}

export { ToggleGroup, ToggleGroupItem };
