import type * as React from "react";

import { cn } from "cn";

type TextareaProps = React.ComponentProps<"textarea"> & {
  /** `portfolio` is the larger, rounded field used on public portfolio pages. */
  size?: "default" | "portfolio";
  unstyled?: boolean;
};

function Textarea({ className, size = "default", unstyled = false, ...props }: TextareaProps) {
  if (unstyled) return <textarea className={className} {...props} />;

  return (
    <textarea
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-muted-foreground bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:border-input disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
        size === "portfolio" &&
          "min-h-[107px] rounded-2xl bg-card p-(--spacing-md) text-base leading-[1.55] md:text-base dark:bg-card",
        className,
      )}
      data-size={size}
      data-slot="textarea"
      {...props}
    />
  );
}

export { Textarea };
