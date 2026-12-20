import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../styles/cn";

export const statusDotVariants = cva("inline-block size-2.5 shrink-0 rounded-full", {
  defaultVariants: { color: "green" },
  variants: {
    color: {
      blue: "bg-status-info",
      gray: "bg-status-neutral",
      green: "bg-status-success",
      red: "bg-status-error",
    },
  },
});

export type StatusIndicatorVariants = VariantProps<typeof statusDotVariants>;

export type StatusIndicatorProps = Omit<ComponentProps<"span">, "color"> &
  StatusIndicatorVariants & {
    /**
     * "decorative" hides the dot from assistive tech and needs visible text next to it.
     * "semantic" exposes the status through `label`, which is required.
     */
    mode?: "decorative" | "semantic";
    /** Status text. Required for "semantic"; shown beside the dot in both modes when set. */
    label?: string;
    /** Pulses the dot when it represents a live condition. */
    pulse?: boolean;
  };

/** A small coloured dot that marks a state. Colour is never the only signal: pair it with text. */
export function StatusIndicator({
  className,
  color = "green",
  mode = "decorative",
  label,
  pulse = false,
  ...props
}: StatusIndicatorProps) {
  const dot = (
    <span
      className={cn(statusDotVariants({ color }), pulse && "motion-pulse")}
      data-slot="status-dot"
    />
  );

  if (mode === "decorative") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-s text-sm leading-normal text-foreground",
          className,
        )}
        data-color={color}
        data-mode={mode}
        data-slot="status-indicator"
        {...props}
      >
        <span aria-hidden="true">{dot}</span>
        {label}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-s text-sm leading-normal text-foreground",
        className,
      )}
      data-color={color}
      data-mode={mode}
      data-slot="status-indicator"
      role="status"
      {...props}
    >
      <span aria-hidden="true">{dot}</span>
      <span>{label}</span>
    </span>
  );
}
