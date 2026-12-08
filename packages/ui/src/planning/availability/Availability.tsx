"use client";

import { useId } from "react";

import { cn } from "cn";
import { Plus } from "lucide-react";

import { Button } from "../../actions/button";
import { Switch } from "../../actions/switch";
import { Input } from "../../forms/input/input";

export type TimeWindowValue = { end: string; start: string };

export type TimeWindowProps = {
  className?: string;
  onChange?: (value: TimeWindowValue) => void;
  onRemove?: () => void;
  value: TimeWindowValue;
};

export function isWindowValid({ end, start }: TimeWindowValue) {
  return Boolean(start && end && end > start);
}

/** Recurring availability window. End must be after start. */
export function TimeWindow({ className, onChange, onRemove, value }: TimeWindowProps) {
  const invalid = !isWindowValid(value);
  const invalidId = useId();
  return (
    <div
      className={cn("flex flex-col gap-(--spacing-xs)", className)}
      data-slot="planning-time-window"
    >
      <div className="flex items-center gap-(--spacing-s)">
        <Input
          aria-label="Start time"
          className="w-[94px]"
          onChange={(event) => onChange?.({ ...value, start: event.target.value })}
          type="time"
          value={value.start}
        />
        <span className="w-4 text-center text-xs text-muted-foreground">to</span>
        <Input
          aria-describedby={invalid ? invalidId : undefined}
          aria-invalid={invalid}
          aria-label="End time"
          className="w-[94px]"
          onChange={(event) => onChange?.({ ...value, end: event.target.value })}
          type="time"
          value={value.end}
        />
        {onRemove ? (
          <Button onClick={onRemove} size="sm" type="button" variant="ghost">
            Remove
          </Button>
        ) : null}
      </div>
      {invalid ? (
        <p className="text-xs text-destructive" id={invalidId} role="alert">
          End time must be after start time.
        </p>
      ) : null}
    </div>
  );
}

export type AvailabilityDayProps = {
  className?: string;
  day: string;
  enabled: boolean;
  layout?: "wide" | "compact";
  onEnabledChange?: (enabled: boolean) => void;
  onWindowsChange?: (windows: TimeWindowValue[]) => void;
  windows: TimeWindowValue[];
};

/** One weekday of recurring availability: switch plus one or more time windows. */
export function AvailabilityDay({
  className,
  day,
  enabled,
  layout = "wide",
  onEnabledChange,
  onWindowsChange,
  windows,
}: AvailabilityDayProps) {
  const compact = layout === "compact";
  const state = !enabled
    ? "unavailable"
    : windows.some((window) => !isWindowValid(window))
      ? "invalid"
      : windows.length > 1
        ? "split"
        : "available";

  return (
    <div
      className={cn(
        "flex gap-(--spacing-sm) border-b border-border p-(--spacing-md)",
        compact && "flex-col",
        className,
      )}
      data-layout={layout}
      data-slot="planning-availability-day"
      data-state={state}
    >
      <div className="flex h-10 w-40 shrink-0 items-center gap-(--spacing-sm) text-sm font-medium text-foreground">
        <Switch aria-label={day} checked={enabled} onCheckedChange={onEnabledChange} />
        {day}
      </div>
      {enabled ? (
        <div className="flex flex-col gap-(--spacing-s)">
          {windows.map((window, index) => (
            <TimeWindow
              // biome-ignore lint/suspicious/noArrayIndexKey: windows have no id; position is identity
              key={index}
              onChange={(next) =>
                onWindowsChange?.(windows.map((item, i) => (i === index ? next : item)))
              }
              onRemove={
                windows.length > 1
                  ? () => onWindowsChange?.(windows.filter((_, i) => i !== index))
                  : undefined
              }
              value={window}
            />
          ))}
          {onWindowsChange ? (
            <Button
              className="self-start"
              onClick={() => onWindowsChange([...windows, { end: "17:00", start: "13:00" }])}
              size="sm"
              variant="ghost"
            >
              <Plus /> Add hours
            </Button>
          ) : null}
        </div>
      ) : (
        <p className="flex h-10 items-center text-sm text-muted-foreground">Unavailable</p>
      )}
    </div>
  );
}

export type AvailabilityScheduleValue = Record<
  string,
  { enabled: boolean; windows: TimeWindowValue[] }
>;

export type AvailabilityScheduleProps = {
  className?: string;
  days?: string[];
  layout?: "wide" | "compact";
  onChange?: (value: AvailabilityScheduleValue) => void;
  onSave?: () => void;
  timezone?: string;
  value: AvailabilityScheduleValue;
};

const DEFAULT_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** Weekly recurring availability editor. */
export function AvailabilitySchedule({
  className,
  days = DEFAULT_DAYS,
  layout = "wide",
  onChange,
  onSave,
  timezone,
  value,
}: AvailabilityScheduleProps) {
  return (
    <section
      className={cn("flex flex-col rounded-2xl border border-border bg-card", className)}
      data-layout={layout}
      data-slot="planning-availability-schedule"
    >
      <header className="flex items-center gap-(--spacing-sm) p-(--spacing-lg) pb-(--spacing-md)">
        <div className="flex min-w-0 flex-1 flex-col gap-(--spacing-xs)">
          <h2 className="text-lg font-semibold text-foreground">Weekly availability</h2>
          {timezone ? <p className="text-xs text-muted-foreground">{timezone}</p> : null}
        </div>
        {onSave ? <Button onClick={onSave}>Save</Button> : null}
      </header>
      {days.map((day) => {
        const entry = value[day] ?? { enabled: false, windows: [] };
        return (
          <AvailabilityDay
            day={day}
            enabled={entry.enabled}
            key={day}
            layout={layout}
            onEnabledChange={(enabled) =>
              onChange?.({
                ...value,
                [day]: {
                  enabled,
                  windows: entry.windows.length
                    ? entry.windows
                    : [{ end: "17:00", start: "09:00" }],
                },
              })
            }
            onWindowsChange={(windows) => onChange?.({ ...value, [day]: { ...entry, windows } })}
            windows={entry.windows}
          />
        );
      })}
    </section>
  );
}
