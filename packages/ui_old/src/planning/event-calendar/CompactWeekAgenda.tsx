import { CalendarDays, ChevronRight } from "lucide-react";

import { Button } from "../../actions/button";
import { Checkbox } from "../../forms/checkbox";
import { DayHeading } from "../day-heading";
import type { CalendarEvent, EventCalendarProps } from "./EventCalendar";

type AgendaProps = {
  dates: { date: number; iso: string; weekday: string }[];
  dateLabel: string;
  events: CalendarEvent[];
  onOpenEvent?: EventCalendarProps["onOpenEvent"];
  onSelectDate?: EventCalendarProps["onSelectDate"];
  onToggleEvent?: EventCalendarProps["onToggleEvent"];
  selectedDate: string;
};

/** Label for the time column: the display time, else the start hour, else "Anytime". */
function agendaTime(event: CalendarEvent): string {
  if (event.time) return event.time;
  if (event.hour !== undefined) return `${String(event.hour).padStart(2, "0")}:00`;
  return "Anytime";
}

function AgendaItem({
  event,
  onOpenEvent,
  onToggleEvent,
}: Pick<AgendaProps, "onOpenEvent" | "onToggleEvent"> & { event: CalendarEvent }) {
  const arrow = <ChevronRight className="size-4 text-muted-foreground" />;
  return (
    <li className="grid min-h-20 grid-cols-[3.75rem_2rem_1fr_auto_1.5rem] items-center gap-s px-xs">
      <span className="text-xs text-muted-foreground">{agendaTime(event)}</span>
      <span
        aria-hidden
        className="grid size-8 place-items-center rounded-lg bg-accent text-primary"
      >
        <CalendarDays className="size-4" />
      </span>
      <div className="grid min-w-0 gap-1">
        <span className="text-sm font-medium wrap-anywhere">{event.title}</span>
        {event.description && (
          <span className="text-xs text-muted-foreground">{event.description}</span>
        )}
      </div>
      {event.completed !== undefined && (
        <Checkbox
          aria-label={`Complete ${event.title}`}
          checked={event.completed}
          disabled={!onToggleEvent}
          onCheckedChange={(next) => onToggleEvent?.(event, next === true)}
        />
      )}
      {onOpenEvent && (
        <Button
          aria-label={`Open ${event.title}`}
          className="col-end-6 size-6"
          onClick={() => onOpenEvent(event)}
          size="icon"
          variant="ghost"
        >
          {arrow}
        </Button>
      )}
    </li>
  );
}

export function CompactWeekAgenda({
  dates,
  dateLabel,
  events,
  onOpenEvent,
  onSelectDate,
  onToggleEvent,
  selectedDate,
}: AgendaProps) {
  return (
    <div className="grid gap-md">
      <div className="grid grid-cols-7">
        {dates.map(({ date, iso, weekday }) => {
          const selected = iso === selectedDate;
          return onSelectDate ? (
            <div className="relative" key={iso}>
              <DayHeading
                aria-hidden
                date={date}
                selected={selected}
                weekday={weekday.slice(0, 1)}
              />
              <Button
                aria-label={`${weekday} ${date}`}
                aria-pressed={selected}
                className="absolute inset-0 w-full rounded-md focus-visible:outline-2 focus-visible:outline-ring"
                onClick={() => onSelectDate(iso)}
                type="button"
                unstyled
              />
            </div>
          ) : (
            <DayHeading date={date} key={iso} selected={selected} weekday={weekday.slice(0, 1)} />
          );
        })}
      </div>
      <div className="grid gap-xs">
        <div className="flex items-baseline justify-between gap-s">
          <h3 className="text-base font-semibold">{dateLabel}</h3>
          <span className="rounded-full bg-accent px-s py-0.5 text-xs">
            {events.length} {events.length === 1 ? "item" : "items"}
          </span>
        </div>
        <ol className="m-0 list-none p-0">
          {events.map((event) => (
            <AgendaItem
              event={event}
              key={event.id}
              onOpenEvent={onOpenEvent}
              onToggleEvent={onToggleEvent}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}
