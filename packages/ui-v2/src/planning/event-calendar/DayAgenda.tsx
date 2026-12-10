import { SchedulingAgendaEntry } from "../scheduling-agenda-entry";
import { longDay } from "./dates";
import type { CalendarEvent, EventCalendarHandlers } from "./types";

/** The selected day as a list, for narrow calendars where cells cannot hold titles. */
export function DayAgenda({
  events,
  limit,
  onOpenEvent,
  onToggleEvent,
  selectedDate,
}: Omit<EventCalendarHandlers, "onSelectDate"> & {
  events: CalendarEvent[];
  limit?: number;
  selectedDate: string;
}) {
  return (
    <div className="grid gap-1" data-slot="event-calendar-agenda">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-base font-semibold">{longDay(selectedDate)}</h3>
        <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs">
          {events.length} {events.length === 1 ? "item" : "items"}
        </span>
      </div>
      <ul className="divide-y divide-border">
        {events.slice(0, limit ?? events.length).map((event) => (
          <li key={event.id}>
            <SchedulingAgendaEntry
              detail={event.description}
              onCompletedChange={(done) => onToggleEvent?.(event, done)}
              onOpen={onOpenEvent ? () => onOpenEvent(event) : undefined}
              showCompletion={event.completed !== undefined}
              state={event.completed ? "completed" : "pending"}
              time={event.time ?? "Anytime"}
              title={event.title}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
