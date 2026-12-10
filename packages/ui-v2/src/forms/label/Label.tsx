"use client";

import type * as React from "react";

import { cn } from "cn";
import { Label as LabelPrimitive } from "radix-ui";

export type LabelProps = React.ComponentProps<typeof LabelPrimitive.Root> & {
  /** Shows a visible asterisk. Set `required` on the control too; the asterisk is decorative. */
  required?: boolean;
  /** Skips the default typography and layout, for callers that style the label themselves. */
  unstyled?: boolean;
};

export function Label({
  className,
  children,
  required = false,
  unstyled = false,
  ...props
}: LabelProps) {
  if (unstyled) {
    return (
      <LabelPrimitive.Root className={className} {...props}>
        {children}
      </LabelPrimitive.Root>
    );
  }

  return (
    <LabelPrimitive.Root
      className={cn(
        "flex items-center gap-(--spacing-xs) text-sm leading-[18px] font-medium text-foreground select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      data-required={required || undefined}
      data-slot="label"
      {...props}
    >
      {children}
      {required ? (
        <span aria-hidden="true" className="text-destructive-text" data-slot="label-required">
          *
        </span>
      ) : null}
    </LabelPrimitive.Root>
  );
}
