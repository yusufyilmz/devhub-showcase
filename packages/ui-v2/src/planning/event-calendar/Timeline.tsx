import { SchedulingDayHeading } from "../scheduling-day-heading";
import { SchedulingEvent } from "../scheduling-event";
import { parseDate, WEEKDAYS, weekdayIndex } from "./dates";
import type { CalendarEvent } from "./types";

const HOUR_REM = 2.75;

/** 08:00 to 17:00, stretched to hold earlier or later events. */
function visibleHours(events: CalendarEvent[]) {
  const starts = events.flatMap((event) => (event.hour === undefined ? [] : [event.hour]));
  const ends = events.flatMap((event) =>
    event.hour === undefined ? [] : [event.endHour ?? event.hour + 1],
  );
  const first = Math.min(8, ...starts);
  const last = Math.max(18, ...ends);
  return Array.from({ length: last - first }, (_, index) => first + index);
}

function range(event: CalendarEvent) {
  const hour = event.hour ?? 0;
  const end = event.endHour ?? hour + 1;
  const clock = (value: number) => `${String(value).padStart(2, "0")}:00`;
  return `${clock(hour)}–${clock(end)}`;
}

function DayColumn({
  events,
  first,
  hours,
  onOpenEvent,
  single,
}: {
  events: CalendarEvent[];
  first: number;
  hours: number[];
  onOpenEvent?: (event: CalendarEvent) => void;
  single: boolean;
}) {
  const starts = [...new Set(events.flatMap((e) => (e.hour === undefined ? [] : [e.hour])))];
  return (
    <div className="relative min-w-0 border-l border-border">
      {hours.map((hour) => (
        <div className="h-11 border-t border-border" key={hour} />
      ))}
      {starts.map((start) => {
        const group = events.filter((event) => event.hour === start);
        const length = Math.max(...group.map((event) => (event.endHour ?? start + 1) - start));
        return (
          <div
            className="absolute inset-x-1 flex gap-1 py-0.5"
            key={start}
            style={{ height: `${length * HOUR_REM}rem`, top: `${(start - first) * HOUR_REM}rem` }}
          >
            {group.map((event) => (
              <SchedulingEvent
                className="h-full"
                // A one-hour slot only has room for the title and time.
                context={single && length > 1 ? event.description : undefined}
                key={event.id}
                onSelect={onOpenEvent ? () => onOpenEvent(event) : undefined}
                presentation="block"
                time={range(event)}
                title={event.title}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

/** Hour rows for one day or a week, with an "Anytime" row for events without a time. */
export function Timeline({
  days,
  events,
  onOpenEvent,
  selectedDate,
}: {
  days: string[];
  events: CalendarEvent[];
  onOpenEvent?: (event: CalendarEvent) => void;
  selectedDate: string;
}) {
  const visible = events.filter((event) => days.includes(event.date));
  const hours = visibleHours(visible);
  const first = hours[0] ?? 8;
  const anytime = visible.filter((event) => event.hour === undefined);
  const columns = { gridTemplateColumns: `3.5rem repeat(${days.length}, minmax(0, 1fr))` };

  return (
    <div className="min-w-0" data-slot="event-calendar-timeline">
      {days.length > 1 ? (
        <div className="grid pb-2" style={columns}>
          <span />
          {days.map((iso) => (
            <SchedulingDayHeading
              date={String(parseDate(iso).getUTCDate())}
              key={iso}
              state={iso === selectedDate ? "selected" : "default"}
              weekday={WEEKDAYS[weekdayIndex(parseDate(iso))] ?? ""}
            />
          ))}
        </div>
      ) : null}
      {anytime.length > 0 ? (
        <div className="grid items-center pb-2" style={columns}>
          <span className="text-xs text-muted-foreground">Anytime</span>
          {days.map((iso) => (
            <div className="flex min-w-0 flex-col gap-1 px-1" key={iso}>
              {anytime
                .filter((event) => event.date === iso)
                .map((event) => (
                  <SchedulingEvent
                    key={event.id}
                    onSelect={onOpenEvent ? () => onOpenEvent(event) : undefined}
                    title={event.title}
                  />
                ))}
            </div>
          ))}
        </div>
      ) : null}
      <div className="grid" style={columns}>
        <div>
          {hours.map((hour) => (
            <div className="h-11 pt-0.5 text-xs text-muted-foreground tabular-nums" key={hour}>
              {String(hour).padStart(2, "0")}:00
            </div>
          ))}
        </div>
        {days.map((iso) => (
          <DayColumn
            events={visible.filter((event) => event.date === iso)}
            first={first}
            hours={hours}
            key={iso}
            onOpenEvent={onOpenEvent}
            single={days.length === 1}
          />
        ))}
      </div>
    </div>
  );
}
