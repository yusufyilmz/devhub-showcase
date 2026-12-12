import { CalendarDays, ChevronRight } from "lucide-react";

import { Button } from "../../actions/button";
import { Checkbox } from "../../forms/checkbox";
import { SchedulingAgendaEntry } from "../scheduling-agenda-entry";
import { formatDate, longDay } from "./dates";
import type { CalendarEvent, EventCalendarHandlers } from "./types";

function agendaTime({ time, hour }: CalendarEvent) {
  return time || (hour === undefined ? "Anytime" : `${String(hour).padStart(2, "0")}:00`);
}

function WeekAgendaRow({
  event,
  onOpenEvent,
  onToggleEvent,
}: Omit<EventCalendarHandlers, "onSelectDate"> & { event: CalendarEvent }) {
  return (
    <li className="grid min-h-19 grid-cols-[3.75rem_2rem_minmax(0,1fr)_auto_auto] items-center gap-s px-xs">
      <span className="text-xs text-muted-foreground wrap-anywhere">{agendaTime(event)}</span>
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-lg bg-accent text-primary"
      >
        <CalendarDays className="size-4" />
      </span>
      <div className="grid min-w-0 gap-xs wrap-anywhere">
        <span className="text-sm font-medium">{event.title}</span>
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
          className="col-end-6"
          onClick={() => onOpenEvent(event)}
          size="icon-xs"
          variant="ghost"
        >
          <ChevronRight aria-hidden="true" />
        </Button>
      )}
    </li>
  );
}

/** The selected day as a list, for narrow calendars where cells cannot hold titles. */
export function DayAgenda({
  events,
  limit,
  onOpenEvent,
  onToggleEvent,
  selectedDate,
  weekly = false,
}: Omit<EventCalendarHandlers, "onSelectDate"> & {
  events: CalendarEvent[];
  limit?: number;
  weekly?: boolean;
  selectedDate: string;
}) {
  return (
    <div className="grid gap-xs" data-slot="event-calendar-agenda">
      <div className="flex items-center justify-between gap-s">
        <h3 className="text-base leading-5 font-semibold">
          {weekly
            ? formatDate(selectedDate, { day: "numeric", month: "long", weekday: "long" })
            : longDay(selectedDate)}
        </h3>
        <span className="shrink-0 rounded-full bg-accent px-s py-0.5 text-xs leading-4.5">
          {events.length} {events.length === 1 ? "item" : "items"}
        </span>
      </div>
      {weekly ? (
        <ol className="grid gap-xs">
          {events.map((event) => (
            <WeekAgendaRow
              event={event}
              key={event.id}
              onOpenEvent={onOpenEvent}
              onToggleEvent={onToggleEvent}
            />
          ))}
        </ol>
      ) : (
        <ul className="grid gap-xs">
          {events.slice(0, limit ?? events.length).map((event) => (
            <li key={event.id}>
              <SchedulingAgendaEntry
                className="min-h-19 gap-s px-xs"
                detail={event.description}
                onCompletedChange={(done) => onToggleEvent?.(event, done)}
                onOpen={onOpenEvent ? () => onOpenEvent(event) : undefined}
                showCompletion={event.completed !== undefined}
                state={event.completed ? "completed" : "pending"}
                time={agendaTime(event)}
                title={event.title}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
