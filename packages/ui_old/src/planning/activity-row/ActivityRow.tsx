"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { CalendarDays, ChevronRight } from "lucide-react";

import { Button } from "../../actions/button";
import { Checkbox } from "../../forms/checkbox/checkbox";

export type ActivityRowProps = {
  className?: string;
  completed?: boolean;
  description?: string;
  icon?: ReactNode;
  layout?: "wide" | "compact";
  onOpen?: () => void;
  onToggleComplete?: (completed: boolean) => void;
  time: string;
  title: string;
};

/** Schedule activity row. Completion and open-details are separate 44px targets. */
export function ActivityRow({
  className,
  completed = false,
  description,
  icon,
  layout = "wide",
  onOpen,
  onToggleComplete,
  time,
  title,
}: ActivityRowProps) {
  const compact = layout === "compact";
  return (
    <div
      className={cn(
        "flex items-center gap-(--spacing-s) py-(--spacing-xs)",
        compact ? "min-h-[66px]" : "min-h-[60px]",
        className,
      )}
      data-layout={layout}
      data-slot="planning-activity-row"
      data-state={completed ? "completed" : "pending"}
    >
      <p
        className={cn(
          "shrink-0 font-mono text-sm leading-[21px] font-medium text-muted-foreground",
          compact ? "w-12" : "w-[54px]",
        )}
      >
        {time}
      </p>
      {compact ? null : (
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-primary">
          {icon ?? <CalendarDays className="size-[17px]" />}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p
          className={cn(
            "text-base leading-tight font-semibold text-foreground",
            completed && "line-through",
          )}
        >
          {title}
        </p>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </div>
      <span className="flex size-11 shrink-0 items-center justify-center">
        <Checkbox
          aria-label={`Complete ${title}`}
          checked={completed}
          onCheckedChange={(value) => onToggleComplete?.(value === true)}
        />
      </span>
      <Button
        aria-label={`Open ${title}`}
        className="size-11 shrink-0"
        onClick={onOpen}
        size="icon"
        variant="ghost"
      >
        <ChevronRight />
      </Button>
    </div>
  );
}
