import type { ComponentProps } from "react";

import { cn } from "../../styles/cn";

export type TextareaProps = ComponentProps<"textarea"> & {
  /** `lg` is the larger, rounded field used on public portfolio pages. */
  size?: "md" | "lg";
  /** Skips the field styling, for callers that style the textarea themselves. */
  unstyled?: boolean;
};

/** Collect a multi-line description in a native field. */
export function Textarea({ className, size = "md", unstyled = false, ...props }: TextareaProps) {
  if (unstyled) return <textarea className={className} {...props} />;

  return (
    <textarea
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-muted-foreground bg-background px-sm shadow-xs py-(--spacing-s) text-sm leading-4.5 text-foreground outline-none transition-[color,border-color,box-shadow] motion-duration-fast placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        size === "lg" &&
          "min-h-[107px] rounded-2xl bg-card p-(--spacing-md) text-base leading-6.25",
        className,
      )}
      data-size={size}
      data-slot="textarea"
      {...props}
    />
  );
}
