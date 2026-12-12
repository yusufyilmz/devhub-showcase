import type * as React from "react";

import {
  NativeSelectOptGroup,
  NativeSelectOption,
  NativeSelect as SharedNativeSelect,
} from "@shared/ui_old/native-select";
import { cn } from "cn";

function NativeSelect({
  className,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & { size?: "sm" | "default" }) {
  return (
    <SharedNativeSelect
      className={cn(
        "h-9 w-full min-w-0 appearance-none rounded-md border border-input bg-transparent px-3 py-2 pr-9 text-sm shadow-xs transition-[background-color,border-color,box-shadow] duration-theme ease-theme outline-none hover:enabled:border-ring/60 selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed data-[size=sm]:h-8 data-[size=sm]:py-1 dark:bg-input/30 dark:hover:bg-input/50",
        className,
      )}
      size={size}
      {...props}
    />
  );
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };
