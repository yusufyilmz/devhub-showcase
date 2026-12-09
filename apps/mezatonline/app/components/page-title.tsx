import type { ComponentProps } from "react";

import { cn } from "cn";

export function PageTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "font-display text-[length:var(--type-display)] leading-[var(--type-display-leading)] font-normal tracking-[var(--type-display-tracking)]",
        className,
      )}
      {...props}
    />
  );
}
