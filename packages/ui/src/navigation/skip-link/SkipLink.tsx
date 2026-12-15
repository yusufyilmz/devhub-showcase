import type { ComponentProps } from "react";

import { cn } from "@shared/theme/cn";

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
        "sr-only z-50 rounded-lg bg-popover text-sm font-medium text-popover-foreground outline-none focus:not-sr-only focus:inline-flex focus:min-h-11 focus:min-w-45 focus:items-center focus:justify-center focus:px-md focus:fixed focus:top-(--spacing-sm) focus:left-(--spacing-sm) focus:outline-2 focus:outline-solid focus:-outline-offset-2 focus:outline-ring",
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
