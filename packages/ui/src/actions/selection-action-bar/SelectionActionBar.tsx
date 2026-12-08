import { cn } from "cn";
import { LayoutTemplate } from "lucide-react";

import type { SelectionActionBarProps } from "./types";

export function SelectionActionBar({
  title,
  detail,
  icon = <LayoutTemplate />,
  action,
  layout = "inline",
  className,
}: SelectionActionBarProps) {
  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-wrap items-center gap-sm rounded-xl border border-border bg-card px-md py-sm text-card-foreground",
        layout === "stacked" && "flex-col items-start",
        className,
      )}
      data-layout={layout}
      data-slot="selection-action-bar"
    >
      <div
        className={cn(
          "flex min-w-0 items-center gap-sm",
          layout === "stacked" ? "w-full" : "flex-1 basis-56",
        )}
      >
        {icon && (
          <span aria-hidden="true" className="shrink-0 text-primary [&>svg]:size-5">
            {icon}
          </span>
        )}
        <div className="grid min-w-0 gap-xs wrap-anywhere" role="status">
          <p className="text-lg leading-tight font-semibold">{title}</p>
          {detail && <p className="text-sm leading-normal text-muted-foreground">{detail}</p>}
        </div>
      </div>
      {action && (
        <div className="min-w-0 max-w-full [&_[data-slot=button]]:h-auto [&_[data-slot=button]]:min-h-7 [&_[data-slot=button]]:max-w-full [&_[data-slot=button]]:whitespace-normal [&_[data-slot=button]]:wrap-anywhere">
          {action}
        </div>
      )}
    </div>
  );
}
