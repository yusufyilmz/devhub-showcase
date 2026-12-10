import type { ComponentProps } from "react";

import { cn } from "cn";

export type SkipLinkProps = ComponentProps<"a"> & {
  /** Target of the skip, normally the id of the page's main region. */
  href?: string;
};

/** Let keyboard users jump past repeated navigation. Hidden until it receives focus. */
export function SkipLink({
  className,
  href = "#main-content",
  children = "Skip to content",
  ...props
}: SkipLinkProps) {
  return (
    <a
      className={cn(
        "sr-only z-50 rounded-md bg-background px-(--spacing-sm) py-(--spacing-xs) text-sm font-medium text-foreground shadow-sm outline-none focus:not-sr-only focus:fixed focus:top-(--spacing-sm) focus:left-(--spacing-sm) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
      data-slot="skip-link"
      href={href}
      {...props}
    >
      {children}
    </a>
  );
}
