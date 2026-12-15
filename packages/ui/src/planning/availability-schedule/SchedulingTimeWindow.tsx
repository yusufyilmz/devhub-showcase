import { useId } from "react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Input } from "../../forms/input";
import { Typography } from "../../typography/typography";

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
  /** Field to flag when invalid. Defaults to both fields for a window-level error. */
  invalidField?: "start" | "end" | "both";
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
  invalidField = "both",
  validationMessage,
  startLabel = "Start time",
  endLabel = "End time",
  separatorLabel = "to",
  removeLabel = "Remove",
  className,
}: SchedulingTimeWindowProps) {
  const invalid = state === "invalid";
  const startInvalid = invalid && invalidField !== "end";
  const endInvalid = invalid && invalidField !== "start";
  const messageId = useId();
  const descriptionId = invalid && validationMessage ? messageId : undefined;

  return (
    <div
      className={cn("flex w-full flex-col gap-xs", className)}
      data-slot="scheduling-time-window"
      data-state={state}
    >
      <div className="flex flex-wrap items-center gap-s">
        <Input
          aria-describedby={startInvalid ? descriptionId : undefined}
          aria-invalid={startInvalid || undefined}
          aria-label={startLabel}
          className="h-10 w-auto min-w-[5.875rem] max-w-full flex-none px-xs"
          onChange={(event) => onStartTimeChange?.(event.currentTarget.value)}
          type="time"
          value={startTime}
        />
        <span className="text-xs text-muted-foreground">{separatorLabel}</span>
        <Input
          aria-describedby={endInvalid ? descriptionId : undefined}
          aria-invalid={endInvalid || undefined}
          aria-label={endLabel}
          className="h-10 w-auto min-w-[5.875rem] max-w-full flex-none px-xs"
          onChange={(event) => onEndTimeChange?.(event.currentTarget.value)}
          type="time"
          value={endTime}
        />
        {onRemove ? (
          <Button className="h-10" onClick={onRemove} size="sm" variant="ghost">
            {removeLabel}
          </Button>
        ) : null}
      </div>
      {invalid && validationMessage ? (
        <Typography
          as="p"
          className="text-destructive-text"
          id={descriptionId}
          role="alert"
          variant="caption"
        >
          {validationMessage}
        </Typography>
      ) : null}
    </div>
  );
}
