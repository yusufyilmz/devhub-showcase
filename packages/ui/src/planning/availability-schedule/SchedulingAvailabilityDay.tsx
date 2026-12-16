import type { ReactNode } from "react";

import { Plus } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Switch } from "../../forms/switch";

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

  const isWide = layout === "wide";
  const addButton =
    onAddWindow && state !== "unavailable" ? (
      <Button
        className={cn("shrink-0", isWide ? "self-start" : "ms-auto")}
        onClick={onAddWindow}
        size="sm"
        variant="ghost"
      >
        <Plus aria-hidden />
        {addLabel}
      </Button>
    ) : null;

  return (
    <div
      className={cn(
        "@container w-full min-w-0 p-md",
        state === "invalid" && "rounded-lg ring-1 ring-inset ring-destructive",
        className,
      )}
      data-layout={layout}
      data-slot="scheduling-availability-day"
      data-state={state}
    >
      <div className={cn("flex flex-col gap-sm", isWide && "@xl:flex-row @xl:items-start")}>
        <div className={cn("flex min-h-10 shrink-0 items-center gap-sm", isWide && "@xl:w-39.5")}>
          <Switch
            aria-label={`Available on ${day}`}
            checked={isEnabled}
            onCheckedChange={(checked) => onEnabledChange?.(checked)}
          />
          <span className="min-w-0 text-sm font-medium text-foreground">{day}</span>
          {isWide ? null : addButton}
        </div>
        {state === "unavailable" ? (
          <span className="flex items-center text-sm leading-normal text-muted-foreground">
            {unavailableLabel}
          </span>
        ) : (
          <div className="flex min-w-0 flex-1 flex-col gap-s">{children}</div>
        )}
        {isWide ? addButton : null}
      </div>
    </div>
  );
}
