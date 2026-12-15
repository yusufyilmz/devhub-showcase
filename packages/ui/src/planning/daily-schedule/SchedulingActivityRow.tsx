import type { ReactNode } from "react";

import { ChevronRight } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Badge } from "../../feedback/badge";
import { Checkbox } from "../../forms/checkbox";

export type SchedulingActivityRowLayout = "wide" | "compact";
export type SchedulingActivityRowState = "pending" | "completed";

export type SchedulingActivityRowProps = {
  /** Start time, shown in monospace. */
  time: string;
  title: string;
  /** Secondary line under the title. */
  description?: string;
  /** Activity icon, rendered inside a muted tile. */
  icon?: ReactNode;
  layout?: SchedulingActivityRowLayout;
  state?: SchedulingActivityRowState;
  /** Called with the next completed value when the completion control changes. */
  onCompletedChange?: (completed: boolean) => void;
  /** Opens the activity. Hidden when omitted. */
  onOpen?: () => void;
  /** Badge shown on a completed activity in the wide layout. */
  completedLabel?: string;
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
  onOpen,
  completedLabel = "Done",
  className,
}: SchedulingActivityRowProps) {
  const completed = state === "completed";

  return (
    <div
      className={cn(
        "flex items-center gap-s py-xs",
        layout === "wide" ? "min-h-15" : "min-h-16.5",
        className,
      )}
      data-layout={layout}
      data-slot="scheduling-activity-row"
      data-state={state}
    >
      <span className="w-14 shrink-0 font-mono text-sm font-medium text-muted-foreground">
        {time}
      </span>
      {icon && layout === "wide" ? (
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-primary [&_svg]:size-4"
        >
          {icon}
        </span>
      ) : null}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-base font-semibold leading-tight text-foreground">
          {title}
        </span>
        {description ? (
          <span className="truncate text-sm text-muted-foreground">{description}</span>
        ) : null}
      </div>
      {completed && layout === "wide" ? <Badge variant="outline">{completedLabel}</Badge> : null}
      <span className="flex size-11 shrink-0 items-center justify-center">
        <Checkbox
          aria-label={`Mark ${title} complete`}
          checked={completed}
          onCheckedChange={(checked) => onCompletedChange?.(checked === true)}
        />
      </span>
      {onOpen ? (
        <Button
          aria-label={`Open details: ${title}`}
          className="size-11"
          onClick={onOpen}
          presentation="icon"
          variant="ghost"
        >
          <ChevronRight />
        </Button>
      ) : null}
    </div>
  );
}
