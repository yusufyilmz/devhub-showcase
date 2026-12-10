import type { ComponentProps } from "react";

import { cn } from "cn";

/** Code inside running text, such as a file name or an import path. */
export function InlineCode({ className, ...props }: ComponentProps<"code">) {
  return (
    <code
      className={cn(
        "rounded-md border border-border bg-muted px-1 py-0.5 font-mono text-[0.9em] text-foreground",
        className,
      )}
      data-slot="inline-code"
      {...props}
    />
  );
}
