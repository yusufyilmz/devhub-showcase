import type { ReactNode } from "react";

import { cn } from "cn";

import { Checkbox } from "../../forms/checkbox";

export type SchedulingActivityRowLayout = "wide" | "compact";
export type SchedulingActivityRowState = "pending" | "completed";

export type SchedulingActivityRowProps = {
  /** Start time, shown in monospace. */
  time: string;
  title: string;
  /** Secondary line, shown only in the wide layout. */
  description?: string;
  /** Activity icon, rendered inside a muted tile. */
  icon?: ReactNode;
  layout?: SchedulingActivityRowLayout;
  state?: SchedulingActivityRowState;
  /** Called with the next completed value when the completion control changes. */
  onCompletedChange?: (completed: boolean) => void;
  className?: string;
};

/** One timed activity in a day plan, with a control to mark it complete. */
export function SchedulingActivityRow({
  time,
  title,
  description,
  icon,
  layout = "wide",
  state = "pending",
  onCompletedChange,
  className,
}: SchedulingActivityRowProps) {
  const completed = state === "completed";

  return (
    <div
      className={cn("flex items-center gap-(--spacing-s) py-(--spacing-xs)", className)}
      data-layout={layout}
      data-slot="scheduling-activity-row"
      data-state={state}
    >
      <span className="w-[54px] shrink-0 font-mono text-sm font-medium text-muted-foreground">
        {time}
      </span>
      {icon ? (
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-primary [&_svg]:size-4"
        >
          {icon}
        </span>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          className={cn(
            "truncate text-base font-semibold text-foreground",
            completed && "text-muted-foreground line-through",
          )}
        >
          {title}
        </span>
        {layout === "wide" && description ? (
          <span className="truncate text-sm text-muted-foreground">{description}</span>
        ) : null}
      </div>
      <span className="flex size-11 shrink-0 items-center justify-center">
        <Checkbox
          aria-label={`Mark ${title} complete`}
          checked={completed}
          onCheckedChange={(checked) => onCompletedChange?.(checked === true)}
        />
      </span>
    </div>
  );
}
