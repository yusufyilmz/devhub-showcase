"use client";

import { cn } from "cn";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

import { Button } from "../../actions/button";
import { SegmentedControl } from "../../actions/segmented-control";
import { DayCell } from "../day-cell";
import { DayHeading } from "../day-heading";
import { Event } from "../event";

export type CalendarView = "month" | "week" | "day";

export type CalendarEvent = {
  /** ISO date, yyyy-mm-dd */
  date: string;
  /** 24h start hour, used by week/day views */
  hour?: number;
  id: string;
  time?: string;
  title: string;
};

export type EventCalendarProps = {
  className?: string;
  events?: CalendarEvent[];
  layout?: "wide" | "compact";
  onAddEvent?: () => void;
  onNavigate?: (direction: "prev" | "next" | "today") => void;
  onOpenDay?: (isoDate: string) => void;
  onSelectDate?: (isoDate: string) => void;
  onViewChange?: (view: CalendarView) => void;
  /** Any date inside the visible range, yyyy-mm-dd */
  selectedDate: string;
  timezone?: string;
  today?: string;
  view?: CalendarView;
};

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = Array.from({ length: 10 }, (_, index) => index + 8);

function parse(iso: string) {
  const [year = 1970, month = 1, day = 1] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function toIso(date: Date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, amount: number) {
  return new Date(date.getTime() + amount * 86_400_000);
}

/** Monday-first, 42-cell month matrix. */
export function monthCells(iso: string) {
  const anchor = parse(iso);
  const first = new Date(Date.UTC(anchor.getUTCFullYear(), anchor.getUTCMonth(), 1));
  const offset = (first.getUTCDay() + 6) % 7;
  const start = addDays(first, -offset);
  return Array.from({ length: 42 }, (_, index) => {
    const date = addDays(start, index);
    return {
      date: toIso(date),
      day: date.getUTCDate(),
      outside: date.getUTCMonth() !== anchor.getUTCMonth(),
    };
  });
}

function weekDays(iso: string) {
  const anchor = parse(iso);
  const start = addDays(anchor, -((anchor.getUTCDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

function title(view: CalendarView, iso: string) {
  const date = parse(iso);
  const fmt = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en", { timeZone: "UTC", ...options }).format(date);
  return view === "month"
    ? fmt({ month: "long", year: "numeric" })
    : view === "week"
      ? `Week of ${fmt({ day: "numeric", month: "short" })}`
      : fmt({ day: "numeric", month: "long", year: "numeric" });
}

function Timeline({
  compact,
  days,
  events,
  selectedDate,
}: {
  compact: boolean;
  days: string[];
  events: CalendarEvent[];
  selectedDate: string;
}) {
  const columns = { gridTemplateColumns: `3rem repeat(${days.length}, minmax(0, 1fr))` };
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <div className="grid border-b border-border" style={columns}>
        <span />
        {days.map((iso) => {
          const date = parse(iso);
          return (
            <DayHeading
              date={date.getUTCDate()}
              key={iso}
              selected={iso === selectedDate}
              weekday={WEEKDAYS[(date.getUTCDay() + 6) % 7] ?? ""}
            />
          );
        })}
      </div>
      {HOURS.map((hour) => (
        <div
          className={cn(
            "grid border-b border-border last:border-b-0",
            compact ? "min-h-12" : "min-h-14",
          )}
          key={hour}
          style={columns}
        >
          <span className="px-(--spacing-xs) py-(--spacing-xs) text-xs text-muted-foreground">
            {String(hour).padStart(2, "0")}:00
          </span>
          {days.map((iso) => (
            <div
              className="flex flex-col gap-(--spacing-xs) border-l border-border p-(--spacing-xs)"
              key={iso}
            >
              {events
                .filter((event) => event.date === iso && event.hour === hour)
                .map((event) => (
                  <Event
                    context={undefined}
                    key={event.id}
                    presentation={days.length === 1 ? "block" : "chip"}
                    time={event.time}
                    title={event.title}
                  />
                ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Month / week / day event calendar. Wide and compact layouts share the same markup. */
export function EventCalendar({
  className,
  events = [],
  layout = "wide",
  onAddEvent,
  onNavigate,
  onOpenDay,
  onSelectDate,
  onViewChange,
  selectedDate,
  timezone,
  today,
  view = "month",
}: EventCalendarProps) {
  const compact = layout === "compact";
  const selectedEvents = events.filter((event) => event.date === selectedDate);

  return (
    <div
      className={cn(
        "flex flex-col gap-(--spacing-md) rounded-2xl border border-border bg-card p-(--spacing-lg)",
        compact && "p-(--spacing-md)",
        className,
      )}
      data-layout={layout}
      data-slot="planning-event-calendar"
      data-view={view}
    >
      <header className="flex flex-col gap-(--spacing-md)">
        <div className="flex items-center gap-(--spacing-sm)">
          <div className="flex min-w-0 flex-1 flex-col gap-(--spacing-xs)">
            <h2 className="text-2xl leading-tight font-semibold tracking-tight text-foreground">
              {title(view, selectedDate)}
            </h2>
            {timezone ? <p className="text-xs text-muted-foreground">{timezone}</p> : null}
          </div>
          {onAddEvent ? (
            <Button
              aria-label={compact ? "New event" : undefined}
              onClick={onAddEvent}
              size={compact ? "icon" : "default"}
            >
              <Plus />
              {compact ? null : "New event"}
            </Button>
          ) : null}
        </div>
        <div className="flex items-center justify-between gap-(--spacing-sm)">
          <div className="flex items-center gap-(--spacing-xs)">
            <Button
              aria-label="Previous"
              onClick={() => onNavigate?.("prev")}
              size="icon"
              variant="ghost"
            >
              <ChevronLeft />
            </Button>
            <Button
              aria-label="Next"
              onClick={() => onNavigate?.("next")}
              size="icon"
              variant="ghost"
            >
              <ChevronRight />
            </Button>
            <Button onClick={() => onNavigate?.("today")} variant="outline">
              Today
            </Button>
          </div>
          <SegmentedControl
            buttons={[
              { label: "Day", value: "day" },
              { label: "Week", value: "week" },
              { label: "Month", value: "month" },
            ]}
            onToggle={(value) => onViewChange?.(value as CalendarView)}
            selected={view}
          />
        </div>
      </header>

      {view === "month" ? (
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="grid h-7 grid-cols-7 items-center text-center text-xs text-muted-foreground">
            {WEEKDAYS.map((weekday) => (
              <span key={weekday}>{compact ? weekday.slice(0, 1) : weekday}</span>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {monthCells(selectedDate).map((cell) => (
              <DayCell
                date={cell.day}
                events={events
                  .filter((event) => event.date === cell.date)
                  .map((event) => ({
                    id: event.id,
                    title: event.time ? `${event.time} ${event.title}` : event.title,
                  }))}
                key={cell.date}
                onClick={() => onSelectDate?.(cell.date)}
                presentation={compact ? "compact" : "full"}
                state={
                  cell.date === selectedDate
                    ? "selected"
                    : cell.date === today
                      ? "today"
                      : cell.outside
                        ? "outside"
                        : "default"
                }
              />
            ))}
          </div>
        </div>
      ) : (
        <Timeline
          compact={compact}
          days={view === "week" ? weekDays(selectedDate).map(toIso) : [selectedDate]}
          events={events}
          selectedDate={selectedDate}
        />
      )}

      <footer className="flex items-center gap-(--spacing-s)">
        <p className="min-w-0 flex-1 text-xs text-muted-foreground">
          {new Intl.DateTimeFormat("en", {
            day: "numeric",
            month: "long",
            timeZone: "UTC",
            weekday: "long",
          }).format(parse(selectedDate))}{" "}
          · {selectedEvents.length} {selectedEvents.length === 1 ? "item" : "items"}
        </p>
        {onOpenDay ? (
          <Button onClick={() => onOpenDay(selectedDate)} size="sm" variant="ghost">
            Open day
          </Button>
        ) : null}
      </footer>
    </div>
  );
}
