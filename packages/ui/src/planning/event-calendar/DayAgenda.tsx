import { CalendarDays, ChevronRight } from "lucide-react";

import { Button } from "../../actions/button";
import { Checkbox } from "../../forms/checkbox";
import { Typography } from "../../typography/typography";
import { AgendaEntry } from "../agenda/AgendaEntry";
import { longDay } from "./dates";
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
    <li className="flex min-h-19 items-center gap-s px-xs">
      <span className="w-14 shrink-0 text-xs text-muted-foreground wrap-anywhere">
        {agendaTime(event)}
      </span>
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-xl bg-muted text-primary"
      >
        <CalendarDays className="size-4" />
      </span>
      <div className="grid min-w-0 flex-1 gap-xs wrap-anywhere">
        <span className="text-sm font-medium">{event.title}</span>
        {event.description && (
          <span className="text-xs text-muted-foreground">{event.description}</span>
        )}
      </div>
      {event.completed !== undefined && (
        <span className="flex h-11 w-10 shrink-0 items-center justify-center">
          <Checkbox
            aria-label={`Complete ${event.title}`}
            checked={event.completed}
            disabled={!onToggleEvent}
            onCheckedChange={(next) => onToggleEvent?.(event, next === true)}
          />
        </span>
      )}
      {onOpenEvent && (
        <Button
          aria-label={`Open ${event.title}`}
          className="h-11 w-10"
          onClick={() => onOpenEvent(event)}
          presentation="icon"
          variant="ghost"
        >
          <ChevronRight aria-hidden="true" />
        </Button>
      )}
    </li>
  );
}

export type DayAgendaProps = Omit<EventCalendarHandlers, "onSelectDate"> & {
  events: CalendarEvent[];
  limit?: number;
  weekly?: boolean;
  selectedDate: string;
};

/** The selected day as a list, for narrow calendars where cells cannot hold titles. */
export function DayAgenda({
  events,
  limit,
  onOpenEvent,
  onToggleEvent,
  selectedDate,
  weekly = false,
}: DayAgendaProps) {
  return (
    <div className="grid gap-xs" data-slot="event-calendar-agenda">
      <div className="flex items-center justify-between gap-s">
        <Typography as="h3" className="leading-5 tracking-normal" variant="h6">
          {longDay(selectedDate)}
        </Typography>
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
              <AgendaEntry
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
