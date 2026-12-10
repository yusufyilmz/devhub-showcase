import type { ComponentProps } from "react";

import { cn } from "cn";

export type TextareaProps = ComponentProps<"textarea"> & {
  /** `portfolio` is the larger, rounded field used on public portfolio pages. */
  size?: "default" | "portfolio";
  /** Skips the field styling, for callers that style the textarea themselves. */
  unstyled?: boolean;
};

export function Textarea({
  className,
  size = "default",
  unstyled = false,
  ...props
}: TextareaProps) {
  if (unstyled) return <textarea className={className} {...props} />;

  return (
    <textarea
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-muted-foreground bg-background px-(--spacing-sm) py-(--spacing-s) text-sm leading-[18px] text-foreground outline-none transition-[color,border-color,box-shadow] motion-duration-fast placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        size === "portfolio" &&
          "min-h-[107px] rounded-2xl bg-card p-(--spacing-md) text-base leading-[25px]",
        className,
      )}
      data-size={size}
      data-slot="textarea"
      {...props}
    />
  );
}
