import type { ComponentProps } from "react";

import { cn } from "cn";

export type ToggleButtonProps = ComponentProps<"button"> & {
  selected?: boolean;
};

export function ToggleButton({
  selected = false,
  className,
  type = "button",
  ...props
}: ToggleButtonProps) {
  return (
    <button
      aria-pressed={selected}
      className={cn(
        "inline-flex h-9 shrink-0 items-center justify-center rounded-md px-3 py-2 text-sm font-medium text-foreground outline-none cursor-pointer transition-colors duration-150 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:bg-muted disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        !props.disabled && "motion-press",
        className,
      )}
      data-slot="toggle-button"
      type={type}
      {...props}
    />
  );
}
