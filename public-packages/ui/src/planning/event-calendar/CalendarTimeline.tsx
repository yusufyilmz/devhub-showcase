import { Button } from "../../actions/button";
import { longDay, parseDate, WEEKDAYS, weekdayIndex } from "./dates";
import type { CalendarDrag } from "./event-drag";
import { SchedulingDayHeading } from "./SchedulingDayHeading";
import { SchedulingEvent } from "./SchedulingEvent";
import type { CalendarEvent } from "./types";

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

/**
 * Places each timed event in a lane. Events that overlap, directly or through another event, share
 * the column width; the rest keep all of it.
 */
function placeEvents(events: CalendarEvent[]) {
  const timed = events
    .flatMap((event) =>
      event.hour === undefined
        ? []
        : [{ end: event.endHour ?? event.hour + 1, event, start: event.hour }],
    )
    .sort((a, b) => a.start - b.start || b.end - a.end);
  const placed: ((typeof timed)[number] & { lane: number; lanes: number })[] = [];
  let group: typeof placed = [];
  let laneEnds: number[] = [];

  function closeGroup() {
    for (const item of group) item.lanes = laneEnds.length;
    placed.push(...group);
    group = [];
    laneEnds = [];
  }

  for (const item of timed) {
    if (laneEnds.length > 0 && item.start >= Math.max(...laneEnds)) closeGroup();
    const free = laneEnds.findIndex((end) => end <= item.start);
    const lane = free === -1 ? laneEnds.length : free;
    laneEnds[lane] = item.end;
    group.push({ ...item, lane, lanes: 1 });
  }
  closeGroup();
  return placed;
}

function DayColumn({
  date,
  drag,
  events,
  first,
  hours,
  onOpenEvent,
  single,
}: {
  date: string;
  drag?: CalendarDrag;
  events: CalendarEvent[];
  first: number;
  hours: number[];
  onOpenEvent?: (event: CalendarEvent) => void;
  single: boolean;
}) {
  return (
    <div
      className="relative min-w-0 border-l border-border"
      data-date={date}
      {...drag?.target(date, (event) => {
        const { top, height } = event.currentTarget.getBoundingClientRect();
        const index = Math.floor(((event.clientY - top) / height) * hours.length);
        return first + Math.min(Math.max(index, 0), hours.length - 1);
      })}
    >
      {hours.map((hour) => (
        <div
          className="h-14 border-t border-border"
          data-calendar-hour={hour}
          key={hour}
          {...drag?.target(date, hour)}
        />
      ))}
      <div className="pointer-events-none absolute inset-x-1 inset-y-0">
        {placeEvents(events).map(({ end, event, lane, lanes, start }) => (
          <div
            className="pointer-events-auto absolute px-0.5 py-0.5"
            {...drag?.source(event)}
            key={event.id}
            style={{
              height: `${((end - start) / hours.length) * 100}%`,
              left: `${(lane / lanes) * 100}%`,
              top: `${((start - first) / hours.length) * 100}%`,
              width: `${100 / lanes}%`,
            }}
          >
            <SchedulingEvent
              className="h-full"
              // A one-hour slot only has room for the title and time.
              context={single && end - start > 1 ? event.description : undefined}
              onSelect={onOpenEvent ? () => onOpenEvent(event) : undefined}
              presentation="block"
              time={range(event)}
              title={event.title}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Hour rows for one day or a week, with an "Anytime" row for events without a time. */
export function CalendarTimeline({
  days,
  drag,
  events,
  onOpenEvent,
  onSelectDate,
  selectedDate,
  timezoneLabel,
}: {
  days: string[];
  drag?: CalendarDrag;
  events: CalendarEvent[];
  onOpenEvent?: (event: CalendarEvent) => void;
  onSelectDate?: (date: string) => void;
  selectedDate: string;
  timezoneLabel?: string;
}) {
  const visible = events.filter((event) => days.includes(event.date));
  const hours = visibleHours(visible);
  const first = hours[0] ?? 8;
  const anytime = visible.filter((event) => event.hour === undefined);
  const gutter = days.length === 1 ? "3rem" : "3.5rem";
  const columns = { gridTemplateColumns: `${gutter} repeat(${days.length}, minmax(0, 1fr))` };

  return (
    <div className="min-w-0" data-slot="event-calendar-timeline">
      {days.length > 1 ? (
        <div className="grid min-h-16 items-center" style={columns}>
          <span className="text-center text-xs text-muted-foreground wrap-anywhere">
            {timezoneLabel}
          </span>
          {days.map((iso) => {
            const date = String(parseDate(iso).getUTCDate());
            const weekday = WEEKDAYS[weekdayIndex(parseDate(iso))] ?? "";
            const state = iso === selectedDate ? "selected" : "default";
            return onSelectDate ? (
              <Button
                aria-label={`${weekday} ${date}, ${longDay(iso)}`}
                aria-pressed={iso === selectedDate}
                className="cursor-pointer rounded-md hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                key={iso}
                onClick={() => onSelectDate(iso)}
                type="button"
                unstyled
              >
                <SchedulingDayHeading date={date} state={state} weekday={weekday} />
              </Button>
            ) : (
              <SchedulingDayHeading date={date} key={iso} state={state} weekday={weekday} />
            );
          })}
        </div>
      ) : null}
      {anytime.length > 0 || drag ? (
        <div className="grid min-h-10 items-center" style={columns}>
          <span className="text-xs text-muted-foreground">Anytime</span>
          {days.map((iso) => (
            <div
              className="flex min-h-10 min-w-0 flex-col gap-xs px-xs"
              key={iso}
              {...drag?.target(iso, null)}
            >
              {anytime
                .filter((event) => event.date === iso)
                .map((event) => (
                  <div key={event.id} {...drag?.source(event)}>
                    <SchedulingEvent
                      onSelect={onOpenEvent ? () => onOpenEvent(event) : undefined}
                      title={event.title}
                    />
                  </div>
                ))}
            </div>
          ))}
        </div>
      ) : null}
      <div className="grid" style={columns}>
        <div>
          {hours.map((hour) => (
            <div className="h-14 pt-0.5 text-xs text-muted-foreground tabular-nums" key={hour}>
              {String(hour).padStart(2, "0")}:00
            </div>
          ))}
        </div>
        {days.map((iso) => (
          <DayColumn
            date={iso}
            drag={drag}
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
