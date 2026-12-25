"use client";

import type * as React from "react";

import { Switch as SwitchPrimitive } from "radix-ui";

import { cn } from "../../styles/cn";

export type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root>;

/** Turn one setting on or off immediately. */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "peer inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-muted-foreground bg-foreground/20 p-px outline-none transition-colors motion-duration-fast cursor-pointer focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-transparent data-[state=checked]:bg-primary",
        className,
      )}
      data-slot="switch"
      {...props}
    >
      <SwitchPrimitive.Thumb
        className="pointer-events-none block size-4 rounded-full border border-border bg-background transition-transform motion-duration-fast data-[state=checked]:translate-x-4"
        data-slot="switch-thumb"
      />
    </SwitchPrimitive.Root>
  );
}
