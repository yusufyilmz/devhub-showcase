import type { ComponentProps } from "react";

import { cn } from "cn";

export function SkipLink({
  className,
  children,
  href = "#main-content",
  ...props
}: ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded-sm focus:bg-background focus:px-4 focus:py-3 focus:text-foreground focus:outline-2 focus:outline-offset-2 focus:outline-ring",
        className,
      )}
      href={href}
      {...props}
    >
      {children}
    </a>
  );
}
