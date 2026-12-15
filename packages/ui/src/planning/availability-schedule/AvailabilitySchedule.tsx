import type { ComponentProps } from "react";

import { Clock } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { Typography } from "../../typography/typography";
import {
  SchedulingAvailabilityDay,
  type SchedulingAvailabilityDayState,
} from "./SchedulingAvailabilityDay";
import { SchedulingTimeWindow } from "./SchedulingTimeWindow";

export type AvailabilityWindow = {
  id: string;
  startTime: string;
  endTime: string;
  /** Message shown when the window is invalid, such as an end before the start. */
  validationMessage?: string;
};

export type AvailabilityDay = {
  day: string;
  enabled: boolean;
  windows: AvailabilityWindow[];
  state?: SchedulingAvailabilityDayState;
};

export type AvailabilityScheduleProps = Omit<ComponentProps<"section">, "children"> & {
  /** Heading, such as "Weekly availability". */
  title: string;
  /** Supporting line under the heading. */
  description?: string;
  /** Time zone label shown beside the heading. */
  timezone?: string;
  /** One entry per weekday, in display order. */
  days: AvailabilityDay[];
  /** `compact` stacks each day for a phone. */
  layout?: "compact" | "wide";
  /** Called when the user edits a window's start or end. */
  onWindowChange?: (
    dayIndex: number,
    windowId: string,
    times: { endTime: string; startTime: string },
  ) => void;
  /** Called when a day is switched on or off. */
  onDayEnabledChange?: (dayIndex: number, enabled: boolean) => void;
  /** Called when the user adds a window to a day. */
  onAddWindow?: (dayIndex: number) => void;
  /** Called when the user removes a window. */
  onRemoveWindow?: (dayIndex: number, windowId: string) => void;
  /** Called when the user saves. Hidden when omitted. */
  onSave?: () => void;
  /** Helper text next to the save action. */
  saveHelper?: string;
  /** Label for the save action. */
  saveLabel?: string;
};

type DayRowProps = Pick<
  AvailabilityScheduleProps,
  "layout" | "onAddWindow" | "onDayEnabledChange" | "onRemoveWindow" | "onWindowChange"
> & { day: AvailabilityDay; dayIndex: number };

/** A day that is switched off reads as unavailable whatever its windows hold. */
function dayState(day: AvailabilityDay): SchedulingAvailabilityDayState {
  if (day.state) return day.state;
  return day.enabled ? "available" : "unavailable";
}

function DayRow({
  day,
  dayIndex,
  layout,
  onAddWindow,
  onDayEnabledChange,
  onRemoveWindow,
  onWindowChange,
}: DayRowProps) {
  return (
    <SchedulingAvailabilityDay
      day={day.day}
      enabled={day.enabled}
      layout={layout}
      onAddWindow={onAddWindow ? () => onAddWindow(dayIndex) : undefined}
      onEnabledChange={
        onDayEnabledChange ? (enabled) => onDayEnabledChange(dayIndex, enabled) : undefined
      }
      state={dayState(day)}
    >
      {day.windows.map(({ endTime, id, startTime, validationMessage }) => (
        <SchedulingTimeWindow
          endTime={endTime}
          key={id}
          onEndTimeChange={(value) => onWindowChange?.(dayIndex, id, { endTime: value, startTime })}
          onRemove={onRemoveWindow ? () => onRemoveWindow(dayIndex, id) : undefined}
          onStartTimeChange={(value) =>
            onWindowChange?.(dayIndex, id, { endTime, startTime: value })
          }
          startTime={startTime}
          state={validationMessage ? "invalid" : "default"}
          validationMessage={validationMessage}
        />
      ))}
    </SchedulingAvailabilityDay>
  );
}

/**
 * Weekly booking hours: one row per day with its time windows. Presentation only; edits are
 * reported through callbacks and the caller owns the data.
 */
export function AvailabilitySchedule({
  className,
  days,
  description,
  layout = "wide",
  onAddWindow,
  onDayEnabledChange,
  onRemoveWindow,
  onSave,
  onWindowChange,
  saveHelper,
  saveLabel = "Save availability",
  timezone,
  title,
  ...props
}: AvailabilityScheduleProps) {
  const compact = layout === "compact";
  return (
    <section
      className={className}
      data-layout={layout}
      data-slot="availability-schedule"
      {...props}
    >
      <Card
        className={cn("gap-lg rounded-2xl", compact ? "px-sm py-md" : "p-lg")}
        interaction="static"
      >
        <div className="flex flex-col gap-lg">
          <div className="flex flex-col gap-xs">
            <Typography as="h2" className="tracking-normal" variant="h3">
              {title}
            </Typography>
            {description ? (
              <Typography as="p" color="muted" variant="small">
                {description}
              </Typography>
            ) : null}
          </div>
          {timezone ? (
            <Typography
              as="p"
              className="flex flex-wrap items-center gap-sm leading-4"
              color="muted"
              variant="caption"
            >
              Time zone
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-md py-s text-sm font-medium text-foreground">
                <Clock aria-hidden className="size-4" />
                {timezone}
              </span>
            </Typography>
          ) : null}
        </div>
        <div className="flex flex-col divide-y divide-border border-b border-border">
          {days.map((day, dayIndex) => (
            <DayRow
              day={day}
              dayIndex={dayIndex}
              key={day.day}
              layout={layout}
              onAddWindow={onAddWindow}
              onDayEnabledChange={onDayEnabledChange}
              onRemoveWindow={onRemoveWindow}
              onWindowChange={onWindowChange}
            />
          ))}
        </div>
        {onSave || saveHelper ? (
          <footer
            className={cn(
              "flex gap-md",
              compact ? "flex-col items-stretch" : "flex-wrap items-center justify-between",
            )}
          >
            <span className="text-xs text-muted-foreground">{saveHelper}</span>
            {onSave ? (
              <Button onClick={onSave} size="lg">
                {saveLabel}
              </Button>
            ) : null}
          </footer>
        ) : null}
      </Card>
    </section>
  );
}
