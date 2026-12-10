import type { ComponentProps } from "react";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import {
  SchedulingAvailabilityDay,
  type SchedulingAvailabilityDayState,
} from "../scheduling-availability-day";
import { SchedulingTimeWindow } from "../scheduling-time-window";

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

/**
 * Weekly booking hours: one row per day with its time windows. Presentation only; edits are
 * reported through callbacks and the caller owns the data.
 */
export function AvailabilitySchedule({
  className,
  days,
  description,
  onAddWindow,
  onDayEnabledChange,
  onRemoveWindow,
  onSave,
  saveHelper,
  saveLabel = "Save availability",
  timezone,
  title,
  ...props
}: AvailabilityScheduleProps) {
  return (
    <section className={className} data-slot="availability-schedule" {...props}>
      <Card className="flex flex-col gap-6 p-6">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl leading-7 font-semibold text-foreground">{title}</h2>
            {description ? (
              <p className="text-sm leading-5 text-muted-foreground">{description}</p>
            ) : null}
          </div>
          {timezone ? (
            <p className="text-sm leading-5 text-muted-foreground">Time zone: {timezone}</p>
          ) : null}
        </div>
        <div className="flex flex-col">
          {days.map((day, dayIndex) => (
            <SchedulingAvailabilityDay
              day={day.day}
              enabled={day.enabled}
              key={day.day}
              onAddWindow={onAddWindow ? () => onAddWindow(dayIndex) : undefined}
              onEnabledChange={
                onDayEnabledChange ? (enabled) => onDayEnabledChange(dayIndex, enabled) : undefined
              }
              state={day.state}
            >
              {day.windows.map((window) => (
                <SchedulingTimeWindow
                  endTime={window.endTime}
                  key={window.id}
                  onRemove={onRemoveWindow ? () => onRemoveWindow(dayIndex, window.id) : undefined}
                  startTime={window.startTime}
                  state={window.validationMessage ? "invalid" : "default"}
                  validationMessage={window.validationMessage}
                />
              ))}
            </SchedulingAvailabilityDay>
          ))}
        </div>
        {onSave || saveHelper ? (
          <footer className="flex items-center justify-between gap-4">
            {saveHelper ? (
              <span className="text-sm text-muted-foreground">{saveHelper}</span>
            ) : (
              <span />
            )}
            {onSave ? <Button onClick={onSave}>{saveLabel}</Button> : null}
          </footer>
        ) : null}
      </Card>
    </section>
  );
}
