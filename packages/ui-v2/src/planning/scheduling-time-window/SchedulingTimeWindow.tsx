import { cn } from "cn";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input";

export type SchedulingTimeWindowState = "default" | "invalid";

export type SchedulingTimeWindowProps = {
  /** Start time as HH:MM. */
  startTime: string;
  /** End time as HH:MM. */
  endTime: string;
  onStartTimeChange?: (value: string) => void;
  onEndTimeChange?: (value: string) => void;
  onRemove?: () => void;
  state?: SchedulingTimeWindowState;
  /** Shown under the fields when state is invalid. */
  validationMessage?: string;
  startLabel?: string;
  endLabel?: string;
  separatorLabel?: string;
  removeLabel?: string;
  className?: string;
};

/** A start and end time pair with a remove action and an optional validation message. */
export function SchedulingTimeWindow({
  startTime,
  endTime,
  onStartTimeChange,
  onEndTimeChange,
  onRemove,
  state = "default",
  validationMessage,
  startLabel = "Start time",
  endLabel = "End time",
  separatorLabel = "to",
  removeLabel = "Remove",
  className,
}: SchedulingTimeWindowProps) {
  const invalid = state === "invalid";

  return (
    <div
      className={cn("flex w-full flex-col gap-1", className)}
      data-slot="scheduling-time-window"
      data-state={state}
    >
      <div className="flex flex-wrap items-center gap-(--spacing-s)">
        <Input
          aria-invalid={invalid || undefined}
          aria-label={startLabel}
          className="w-28 flex-none"
          onChange={(event) => onStartTimeChange?.(event.currentTarget.value)}
          type="time"
          value={startTime}
        />
        <span className="text-xs text-muted-foreground">{separatorLabel}</span>
        <Input
          aria-invalid={invalid || undefined}
          aria-label={endLabel}
          className="w-28 flex-none"
          onChange={(event) => onEndTimeChange?.(event.currentTarget.value)}
          type="time"
          value={endTime}
        />
        {onRemove ? (
          <Button onClick={onRemove} size="sm" variant="ghost">
            {removeLabel}
          </Button>
        ) : null}
      </div>
      {invalid && validationMessage ? (
        <p className="text-xs text-destructive-text" role="alert">
          {validationMessage}
        </p>
      ) : null}
    </div>
  );
}
