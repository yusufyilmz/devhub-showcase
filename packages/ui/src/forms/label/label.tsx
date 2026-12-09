"use client";

import type * as React from "react";

import { cn } from "cn";
import { Label as LabelPrimitive } from "radix-ui";

type LabelProps = React.ComponentProps<typeof LabelPrimitive.Root> & {
  /** Show the required marker. Set `required` on the associated control as well. */
  required?: boolean;
  unstyled?: boolean;
};

function Label({ className, required, unstyled = false, ...props }: LabelProps) {
  if (unstyled) return <LabelPrimitive.Root className={className} {...props} />;

  return (
    <LabelPrimitive.Root
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        required && "gap-1 after:content-['*'/''] after:text-destructive-text",
        className,
      )}
      data-slot="label"
      {...props}
    />
  );
}

export { Label };
