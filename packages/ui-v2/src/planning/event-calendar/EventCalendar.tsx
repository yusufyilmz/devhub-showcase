import type { ComponentProps } from "react";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { SchedulingDayCell, type SchedulingDayCellState } from "../scheduling-day-cell";
import { SchedulingDayHeading } from "../scheduling-day-heading";

export type EventCalendarView = "month" | "week" | "day";

export type EventCalendarDay = {
  date: string;
  weekday: string;
  /** Titles of the events on this day. */
  events: string[];
  state?: SchedulingDayCellState;
};

export type EventCalendarProps = Omit<ComponentProps<"section">, "children"> & {
  /** Heading for the visible period, such as "December 2026". */
  title: string;
  /** Which view is active. */
  view: EventCalendarView;
  /** Days to show, in order. A `day` view passes one day. */
  days: EventCalendarDay[];
  /** Index of the day the user has selected. */
  selectedIndex?: number;
  /** Called when the user switches view. */
  onViewChange?: (view: EventCalendarView) => void;
  /** Called with the index of a picked day. */
  onSelectDay?: (index: number) => void;
  /** Called when the user creates an event. Hidden when omitted. */
  onNewEvent?: () => void;
  /** Summary line for the selected day, shown in the footer. */
  footerContext?: string;
};

const views: EventCalendarView[] = ["month", "week", "day"];

/**
 * Calendar of days with their events. The grid is laid out from the `days` the caller passes;
 * view switching and selection are reported through callbacks.
 */
export function EventCalendar({
  className,
  days,
  footerContext,
  onNewEvent,
  onSelectDay,
  onViewChange,
  selectedIndex,
  title,
  view,
  ...props
}: EventCalendarProps) {
  const columns = view === "day" ? 1 : 7;
  return (
    <section className={className} data-slot="event-calendar" data-view={view} {...props}>
      <Card className="flex flex-col gap-4 p-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl leading-7 font-semibold text-foreground">{title}</h2>
          <div className="flex items-center gap-2">
            <fieldset className="flex gap-1">
              <legend className="sr-only">Calendar view</legend>
              {views.map((option) => (
                <Button
                  aria-pressed={option === view}
                  key={option}
                  onClick={onViewChange ? () => onViewChange(option) : undefined}
                  size="sm"
                  variant={option === view ? "default" : "outline"}
                >
                  {option[0]?.toUpperCase()}
                  {option.slice(1)}
                </Button>
              ))}
            </fieldset>
            {onNewEvent ? <Button onClick={onNewEvent}>New event</Button> : null}
          </div>
        </header>
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {view !== "day"
            ? days
                .slice(0, 7)
                .map((day) => (
                  <SchedulingDayHeading
                    date={day.date}
                    key={`h-${day.weekday}`}
                    state="default"
                    weekday={day.weekday}
                  />
                ))
            : null}
          {days.map((day, index) => (
            <button
              aria-pressed={index === selectedIndex}
              className="contents"
              key={`${day.weekday}-${day.date}`}
              onClick={onSelectDay ? () => onSelectDay(index) : undefined}
              type="button"
            >
              <SchedulingDayCell
                date={day.date}
                events={day.events}
                state={index === selectedIndex ? "selected" : (day.state ?? "default")}
              />
            </button>
          ))}
        </div>
        {footerContext ? (
          <footer className="text-sm text-muted-foreground">{footerContext}</footer>
        ) : null}
      </Card>
    </section>
  );
}
