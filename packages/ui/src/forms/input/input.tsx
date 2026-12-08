import type * as React from "react";

import { cn } from "cn";

type InputProps = Omit<React.ComponentProps<"input">, "size"> & {
  density?: "compact" | "comfortable";
  /** `portfolio` is the larger, rounded field used on public portfolio pages. */
  size?: "default" | "portfolio";
};

function Input({ className, density = "compact", size = "default", type, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "w-full min-w-0 rounded-md border border-muted-foreground bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-input disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring",
        "truncate focus:text-clip aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        density === "comfortable" ? "h-11" : "h-9",
        size === "portfolio" &&
          "h-[59px] rounded-2xl bg-card px-(--spacing-md) text-base leading-[1.55] md:text-base dark:bg-card",
        className,
      )}
      data-size={size}
      data-slot="input"
      type={type}
      {...props}
    />
  );
}

export { Input };
