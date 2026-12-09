import type * as React from "react";

import { Textarea as SharedTextarea } from "@shared/ui/textarea";
import { cn } from "cn";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <SharedTextarea
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[background-color,border-color,box-shadow] duration-theme ease-theme outline-none hover:enabled:border-ring/60 placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      data-slot="textarea"
      unstyled
      {...props}
    />
  );
}

export { Textarea };
