import type { ReactNode } from "react";

import { LayoutTemplate } from "lucide-react";

import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";

export type SelectionActionBarProps = {
  title: ReactNode;
  detail?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  layout?: "inline" | "stacked";
  className?: string;
};

/** Summarise a selection and offer the action that applies to it. */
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
        "flex w-full min-w-0 flex-wrap items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-card-foreground",
        layout === "stacked" && "flex-col items-start",
        className,
      )}
      data-layout={layout}
      data-slot="selection-action-bar"
    >
      <div
        className={cn(
          "flex min-w-0 items-center gap-3",
          layout === "stacked" ? "w-full" : "flex-1 basis-56",
        )}
      >
        {icon && (
          <span aria-hidden="true" className="shrink-0 text-primary [&>svg]:size-5">
            {icon}
          </span>
        )}
        <div className="grid min-w-0 gap-1 wrap-anywhere" role="status">
          <Typography as="p" className="text-lg leading-tight font-semibold" variant="inherit">
            {title}
          </Typography>
          {detail && (
            <Typography as="p" color="muted" variant="small">
              {detail}
            </Typography>
          )}
        </div>
      </div>
      {action && <div className="min-w-0 max-w-full">{action}</div>}
    </div>
  );
}
