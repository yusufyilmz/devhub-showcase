"use client";

import type { ComponentProps } from "react";

import { cn } from "cn";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

import { Button } from "../../actions/button";
import { IconButton } from "../../actions/icon-button";
import { SegmentedControl } from "../../overlays/segmented-control";
import { SchedulingDayHeading } from "../scheduling-day-heading";
import { DayAgenda } from "./DayAgenda";
import { longDay, parseDate, periodTitle, WEEKDAYS, weekdayIndex, weekOf } from "./dates";
import { MonthGrid } from "./MonthGrid";
import { Timeline } from "./Timeline";
import type { CalendarEvent, EventCalendarHandlers, EventCalendarView } from "./types";

export type { CalendarEvent, EventCalendarView } from "./types";

export type EventCalendarProps = Omit<ComponentProps<"section">, "children"> &
  EventCalendarHandlers & {
    /** Any date inside the visible period, yyyy-mm-dd. */
    selectedDate: string;
    view?: EventCalendarView;
    events?: CalendarEvent[];
    /** `compact` suits a phone: small day cells with the selected day listed below. */
    layout?: "compact" | "wide";
    /** Replaces the heading worked out from the date and view. */
    title?: string;
    today?: string;
    timezone?: string;
    onViewChange?: (view: EventCalendarView) => void;
    onNavigate?: (direction: "next" | "previous" | "today") => void;
    /** Called when the user creates an event. Hidden when omitted. */
    onAddEvent?: () => void;
    /** Called to open the selected day from the month view. Hidden when omitted. */
    onOpenDay?: (isoDate: string) => void;
  };

const viewOptions = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

const compactMonthLimit = 2;

type HeaderProps = Pick<
  EventCalendarProps,
  "onAddEvent" | "onNavigate" | "onViewChange" | "timezone"
> & { compact: boolean; heading: string; view: EventCalendarView };

function CalendarHeader({
  compact,
  heading,
  onAddEvent,
  onNavigate,
  onViewChange,
  timezone,
  view,
}: HeaderProps) {
  return (
    <header className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold leading-tight tracking-tight">{heading}</h2>
          {timezone ? <p className="text-xs text-muted-foreground">{timezone}</p> : null}
        </div>
        {onAddEvent ? (
          <Button aria-label="New event" onClick={onAddEvent} size={compact ? "icon-lg" : "lg"}>
            <Plus aria-hidden />
            {compact ? null : "New event"}
          </Button>
        ) : null}
      </div>
      <div
        className={cn(
          "flex items-center justify-between gap-3",
          compact && "flex-col items-stretch",
        )}
      >
        <div className="flex items-center gap-1">
          <IconButton
            aria-label="Previous"
            onClick={() => onNavigate?.("previous")}
            variant="ghost"
          >
            <ChevronLeft />
          </IconButton>
          <IconButton aria-label="Next" onClick={() => onNavigate?.("next")} variant="ghost">
            <ChevronRight />
          </IconButton>
          <Button onClick={() => onNavigate?.("today")} variant="outline">
            Today
          </Button>
        </div>
        <SegmentedControl
          aria-label="Calendar view"
          className={compact ? "flex [&>[data-slot=segmented-item]]:flex-1" : undefined}
          onValueChange={(value) => onViewChange?.(value as EventCalendarView)}
          options={viewOptions}
          value={view}
        />
      </div>
    </header>
  );
}

function WeekStrip({
  onSelectDate,
  selectedDate,
}: Pick<EventCalendarProps, "onSelectDate" | "selectedDate">) {
  return (
    <div className="grid grid-cols-7">
      {weekOf(selectedDate).map((iso) => {
        const date = String(parseDate(iso).getUTCDate());
        const weekday = (WEEKDAYS[weekdayIndex(parseDate(iso))] ?? "").slice(0, 1);
        return (
          <button
            aria-label={`${weekday} ${date}, ${longDay(iso)}`}
            aria-pressed={iso === selectedDate}
            className="cursor-pointer rounded-md py-1 focus-visible:outline-2 focus-visible:outline-ring"
            key={iso}
            onClick={() => onSelectDate?.(iso)}
            type="button"
          >
            <SchedulingDayHeading
              date={date}
              state={iso === selectedDate ? "selected" : "default"}
              weekday={weekday}
            />
          </button>
        );
      })}
    </div>
  );
}

type BodyProps = EventCalendarHandlers & {
  compact: boolean;
  dayEvents: CalendarEvent[];
  events: CalendarEvent[];
  previewLimit?: number;
  selectedDate: string;
  today?: string;
  view: EventCalendarView;
};

function CalendarBody({
  compact,
  dayEvents,
  events,
  previewLimit,
  selectedDate,
  today,
  view,
  ...handlers
}: BodyProps) {
  const agenda = (
    <DayAgenda
      events={dayEvents}
      limit={previewLimit}
      onOpenEvent={handlers.onOpenEvent}
      onToggleEvent={handlers.onToggleEvent}
      selectedDate={selectedDate}
    />
  );
  if (view === "month") {
    return (
      <>
        <MonthGrid
          compact={compact}
          events={events}
          onSelectDate={handlers.onSelectDate}
          selectedDate={selectedDate}
          today={today}
        />
        {compact ? agenda : null}
      </>
    );
  }
  if (view === "week" && compact) {
    return (
      <>
        <WeekStrip onSelectDate={handlers.onSelectDate} selectedDate={selectedDate} />
        {agenda}
      </>
    );
  }
  return (
    <Timeline
      days={view === "week" ? weekOf(selectedDate) : [selectedDate]}
      events={events}
      onOpenEvent={handlers.onOpenEvent}
      selectedDate={selectedDate}
    />
  );
}

function CalendarFooter({
  compact,
  count,
  onOpenDay,
  previewLimit,
  selectedDate,
  timezone,
  view,
}: Pick<EventCalendarProps, "onOpenDay" | "selectedDate" | "timezone"> & {
  compact: boolean;
  count: number;
  previewLimit?: number;
  view: EventCalendarView;
}) {
  if (view !== "month") {
    return timezone ? (
      <footer className="text-xs text-muted-foreground">All times in {timezone}</footer>
    ) : null;
  }
  if (compact && !onOpenDay) return null;

  const remaining = Math.max(0, count - (previewLimit ?? count));
  const summary = compact
    ? remaining > 0 && `${remaining} more ${remaining === 1 ? "item" : "items"} in the day view`
    : `${longDay(selectedDate)} · ${count} ${count === 1 ? "item" : "items"}`;
  return (
    <footer className="flex items-center justify-between gap-3">
      {summary ? <p className="text-xs text-muted-foreground">{summary}</p> : null}
      {onOpenDay ? (
        <Button
          className="ms-auto"
          onClick={() => onOpenDay(selectedDate)}
          size="sm"
          variant="ghost"
        >
          Open day
        </Button>
      ) : null}
    </footer>
  );
}

/** Month, week and day calendar. The caller owns the date, the view and the events. */
export function EventCalendar({
  className,
  events = [],
  layout = "wide",
  onAddEvent,
  onNavigate,
  onOpenDay,
  onOpenEvent,
  onSelectDate,
  onToggleEvent,
  onViewChange,
  selectedDate,
  timezone,
  title,
  today,
  view = "month",
  ...props
}: EventCalendarProps) {
  const compact = layout === "compact";
  const dayEvents = events.filter((event) => event.date === selectedDate);
  const previewLimit = compact && view === "month" && onOpenDay ? compactMonthLimit : undefined;
  return (
    <section
      className={cn(
        "flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-card text-card-foreground",
        compact ? "p-3" : "p-6",
        className,
      )}
      data-layout={layout}
      data-slot="event-calendar"
      data-view={view}
      {...props}
    >
      <CalendarHeader
        compact={compact}
        heading={title ?? periodTitle(view, selectedDate)}
        onAddEvent={onAddEvent}
        onNavigate={onNavigate}
        onViewChange={onViewChange}
        timezone={timezone}
        view={view}
      />
      <CalendarBody
        compact={compact}
        dayEvents={dayEvents}
        events={events}
        onOpenEvent={onOpenEvent}
        onSelectDate={onSelectDate}
        onToggleEvent={onToggleEvent}
        previewLimit={previewLimit}
        selectedDate={selectedDate}
        today={today}
        view={view}
      />
      <CalendarFooter
        compact={compact}
        count={dayEvents.length}
        onOpenDay={onOpenDay}
        previewLimit={previewLimit}
        selectedDate={selectedDate}
        timezone={timezone}
        view={view}
      />
    </section>
  );
}
