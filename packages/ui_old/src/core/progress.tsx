"use client";

import type * as React from "react";

import { cn } from "cn";
import { Progress as ProgressPrimitive } from "radix-ui";

function Progress({
  className,
  max = 100,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const fraction =
    typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= limit
      ? value / limit
      : 0;

  return (
    <ProgressPrimitive.Root
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-primary/20 data-[state=indeterminate]:bg-[repeating-linear-gradient(135deg,var(--primary)_0_2px,transparent_2px_6px)]",
        className,
      )}
      data-slot="progress"
      max={limit}
      value={value}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="h-full rounded-full bg-primary motion-safe:transition-[width]"
        data-slot="progress-indicator"
        style={{ width: `${fraction * 100}%` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
