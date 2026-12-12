import type { ComponentProps } from "react";

import { cn } from "cn";

/** Code inside running text, such as a file name or an import path. */
export function InlineCode({ className, ...props }: ComponentProps<"code">) {
  return (
    <code
      className={cn(
        "rounded-sm border border-border bg-background px-1 py-0.5 font-mono text-[13px] font-medium text-foreground",
        className,
      )}
      data-slot="inline-code"
      {...props}
    />
  );
}
