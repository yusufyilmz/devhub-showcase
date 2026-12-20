"use client";

import { type ComponentProps, useRef } from "react";

import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

import { Button } from "../../actions/button";
import { SegmentedControl } from "../../actions/segmented-control";
import { cn } from "../../styles/cn";
import { Typography } from "../../typography/typography";
import { CalendarTimeline } from "./CalendarTimeline";
import { DayAgenda } from "./DayAgenda";
import { longDay, parseDate, periodTitle, WEEKDAYS, weekdayIndex, weekOf } from "./dates";
import { type CalendarDrag, calendarDrag } from "./event-drag";
import { MonthGrid } from "./MonthGrid";
import { SchedulingDayHeading } from "./SchedulingDayHeading";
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
    /** Shows the selected day's agenda below the compact month grid. Defaults to true. */
    showAgenda?: boolean;
    /** Replaces the derived summary below the compact month grid. */
    footerSummary?: string;
    today?: string;
    timezone?: string;
    /** Short time zone label for the wide week gutter, supplied for the visible dates. */
    timezoneLabel?: string;
    /** Enables drag-to-move. Month drops omit the hour, and Anytime drops pass null. */
    onMoveEvent?: (event: CalendarEvent, date: string, hour?: number | null) => void;
    /** Restricts which events can be dragged when onMoveEvent is set. */
    canMoveEvent?: (event: CalendarEvent) => boolean;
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
    <header className="flex flex-col gap-md">
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <div className="grid min-w-0 gap-xs">
          <Typography as="h2" variant="h3">
            {heading}
          </Typography>
          {timezone ? (
            <Typography as="p" className="leading-4.5" color="muted" variant="caption">
              {timezone}
            </Typography>
          ) : null}
        </div>
        {onAddEvent ? (
          <Button
            aria-label="New event"
            className={compact ? "size-10" : "h-10"}
            onClick={onAddEvent}
            size={compact ? "icon" : "lg"}
          >
            <Plus aria-hidden />
            {compact ? null : "New event"}
          </Button>
        ) : null}
      </div>
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-sm",
          compact && "flex-col items-stretch",
        )}
      >
        <div className="flex items-center gap-xs">
          <Button
            aria-label="Previous"
            className="h-10 w-8"
            onClick={() => onNavigate?.("previous")}
            presentation="icon"
            variant="ghost"
          >
            <ChevronLeft />
          </Button>
          <Button
            aria-label="Next"
            className="h-10 w-8"
            onClick={() => onNavigate?.("next")}
            presentation="icon"
            variant="ghost"
          >
            <ChevronRight />
          </Button>
          <Button className="h-10 px-md" onClick={() => onNavigate?.("today")} variant="outline">
            Today
          </Button>
        </div>
        <SegmentedControl
          aria-label="Calendar view"
          className={cn(
            compact && "flex [&>[data-slot=segmented-item]]:flex-1",
            "max-w-full flex-wrap gap-xs p-1",
          )}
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
          <Button
            aria-label={`${weekday} ${date}, ${longDay(iso)}`}
            aria-pressed={iso === selectedDate}
            className="cursor-pointer rounded-md hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
            key={iso}
            onClick={() => onSelectDate?.(iso)}
            type="button"
            unstyled
          >
            <SchedulingDayHeading
              className="h-16 justify-center"
              date={date}
              state={iso === selectedDate ? "selected" : "default"}
              weekday={weekday}
            />
          </Button>
        );
      })}
    </div>
  );
}

type BodyProps = EventCalendarHandlers & {
  compact: boolean;
  dayEvents: CalendarEvent[];
  drag?: CalendarDrag;
  events: CalendarEvent[];
  hideMonthAgenda: boolean;
  previewLimit?: number;
  selectedDate: string;
  today?: string;
  timezoneLabel?: string;
  view: EventCalendarView;
};

function CalendarBody({
  compact,
  dayEvents,
  drag,
  events,
  hideMonthAgenda,
  previewLimit,
  selectedDate,
  today,
  timezoneLabel,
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
      weekly={view === "week"}
    />
  );
  if (view === "month") {
    return (
      <>
        <MonthGrid
          compact={compact}
          drag={compact ? undefined : drag}
          events={events}
          onSelectDate={handlers.onSelectDate}
          selectedDate={selectedDate}
          today={today}
        />
        {compact && !hideMonthAgenda ? agenda : null}
      </>
    );
  }
  if (view === "week" && compact) {
    return (
      <div className="grid gap-lg">
        <WeekStrip onSelectDate={handlers.onSelectDate} selectedDate={selectedDate} />
        {agenda}
      </div>
    );
  }
  return (
    <CalendarTimeline
      days={view === "week" ? weekOf(selectedDate) : [selectedDate]}
      drag={drag}
      events={events}
      onOpenEvent={handlers.onOpenEvent}
      selectedDate={selectedDate}
      timezoneLabel={timezoneLabel}
    />
  );
}

function CalendarFooter({
  compact,
  count,
  footerSummary,
  hideMonthAgenda,
  onOpenDay,
  previewLimit,
  selectedDate,
  timezone,
  view,
}: Pick<EventCalendarProps, "onOpenDay" | "selectedDate" | "timezone"> & {
  compact: boolean;
  count: number;
  footerSummary?: string;
  hideMonthAgenda: boolean;
  previewLimit?: number;
  view: EventCalendarView;
}) {
  if (view !== "month") {
    return timezone ? (
      <footer className="text-xs leading-4.5 text-muted-foreground">All times in {timezone}</footer>
    ) : null;
  }
  const remaining = Math.max(0, count - (previewLimit ?? count));
  let summary: string | undefined;
  if (!compact) {
    summary = `${longDay(selectedDate)} · ${count} ${count === 1 ? "item" : "items"}`;
  } else if (footerSummary !== undefined) {
    summary = footerSummary;
  } else if (hideMonthAgenda) {
    summary = `${count} ${count === 1 ? "item" : "items"} in the day view`;
  } else if (remaining > 0) {
    summary = `${remaining} more ${remaining === 1 ? "item" : "items"} in the day view`;
  }
  if (!summary && !onOpenDay) return null;
  return (
    <footer className="flex items-center justify-between gap-sm">
      {summary ? (
        <Typography as="p" className="leading-4.5" color="muted" variant="caption">
          {summary}
        </Typography>
      ) : null}
      {onOpenDay ? (
        <Button className="ms-auto h-10" onClick={() => onOpenDay(selectedDate)} variant="ghost">
          Open day
        </Button>
      ) : null}
    </footer>
  );
}

/** Month, week and day calendar. The caller owns the date, the view and the events. */
export function EventCalendar({
  canMoveEvent = () => true,
  className,
  events = [],
  footerSummary,
  layout = "wide",
  onAddEvent,
  onMoveEvent,
  onNavigate,
  onOpenDay,
  onOpenEvent,
  onSelectDate,
  onToggleEvent,
  onViewChange,
  selectedDate,
  showAgenda = true,
  timezone,
  timezoneLabel,
  title,
  today,
  view = "month",
  ...props
}: EventCalendarProps) {
  const dragged = useRef<CalendarEvent | null>(null);
  const drag = onMoveEvent ? calendarDrag(dragged, events, onMoveEvent, canMoveEvent) : undefined;
  const compact = layout === "compact";
  const hideMonthAgenda = compact && view === "month" && !showAgenda;
  const dayEvents = events.filter((event) => event.date === selectedDate);
  const previewLimit = compact && view === "month" && onOpenDay ? compactMonthLimit : undefined;
  return (
    <section
      className={cn(
        "flex min-w-0 flex-col gap-md rounded-2xl bg-card text-card-foreground shadow-md ring-1 ring-border ring-inset",
        compact ? "p-md" : "p-lg",
        className,
      )}
      data-layout={layout}
      data-slot="event-calendar"
      data-view={view}
      {...props}
    >
      <CalendarHeader
        compact={compact}
        heading={title ?? periodTitle(view, selectedDate, compact)}
        onAddEvent={onAddEvent}
        onNavigate={onNavigate}
        onViewChange={onViewChange}
        timezone={timezone}
        view={view}
      />
      <CalendarBody
        compact={compact}
        dayEvents={dayEvents}
        drag={drag}
        events={events}
        hideMonthAgenda={hideMonthAgenda}
        onOpenEvent={onOpenEvent}
        onSelectDate={onSelectDate}
        onToggleEvent={onToggleEvent}
        previewLimit={previewLimit}
        selectedDate={selectedDate}
        timezoneLabel={timezoneLabel}
        today={today}
        view={view}
      />
      <CalendarFooter
        compact={compact}
        count={dayEvents.length}
        footerSummary={footerSummary}
        hideMonthAgenda={hideMonthAgenda}
        onOpenDay={onOpenDay}
        previewLimit={previewLimit}
        selectedDate={selectedDate}
        timezone={timezone}
        view={view}
      />
    </section>
  );
}
