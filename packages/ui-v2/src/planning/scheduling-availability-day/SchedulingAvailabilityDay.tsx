import type { ReactNode } from "react";

import { cn } from "cn";

import { Button } from "../../actions/button";
import { Checkbox } from "../../forms/checkbox";

export type SchedulingAvailabilityDayLayout = "wide" | "compact";
export type SchedulingAvailabilityDayState = "available" | "split" | "unavailable" | "invalid";

export type SchedulingAvailabilityDayProps = {
  day: string;
  layout?: SchedulingAvailabilityDayLayout;
  state?: SchedulingAvailabilityDayState;
  /** Whether the day accepts bookings. Defaults to every state except unavailable. */
  enabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
  /** Time window rows, supplied by the caller (for example SchedulingTimeWindow). */
  children?: ReactNode;
  unavailableLabel?: string;
  onAddWindow?: () => void;
  addLabel?: string;
  className?: string;
};

/** One weekday in an availability editor: an enable control, its time windows and an add action. */
export function SchedulingAvailabilityDay({
  day,
  layout = "wide",
  state = "available",
  enabled,
  onEnabledChange,
  children,
  unavailableLabel = "Unavailable",
  onAddWindow,
  addLabel = "Add hours",
  className,
}: SchedulingAvailabilityDayProps) {
  const isEnabled = enabled ?? state !== "unavailable";

  return (
    <div
      className={cn(
        "flex items-start gap-(--spacing-m) rounded-lg",
        layout === "wide" ? "w-full" : "w-auto",
        state === "invalid" && "border border-destructive p-(--spacing-xs)",
        className,
      )}
      data-layout={layout}
      data-slot="scheduling-availability-day"
      data-state={state}
    >
      <div className="flex w-40 shrink-0 items-center gap-(--spacing-s)">
        <Checkbox
          aria-label={`Available on ${day}`}
          checked={isEnabled}
          onCheckedChange={(checked) => onEnabledChange?.(checked === true)}
        />
        <span className="text-sm font-medium text-foreground">{day}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-(--spacing-s)">
        {state === "unavailable" ? (
          <span className="text-sm text-muted-foreground">{unavailableLabel}</span>
        ) : (
          <div className="flex flex-col gap-1">{children}</div>
        )}
        {onAddWindow && state !== "unavailable" ? (
          <Button onClick={onAddWindow} size="sm" variant="ghost">
            {addLabel}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
