import { SchedulingDayCell } from "../scheduling-day-cell";
import { formatDate, monthCells, WEEKDAYS } from "./dates";
import type { CalendarEvent } from "./types";

type CellState = "default" | "outside" | "selected" | "today";

function cellState(date: string, outside: boolean, selected: string, today?: string): CellState {
  if (date === selected) return "selected";
  if (date === today) return "today";
  return outside ? "outside" : "default";
}

export function MonthGrid({
  compact,
  events,
  onSelectDate,
  selectedDate,
  today,
}: {
  compact: boolean;
  events: CalendarEvent[];
  onSelectDate?: (isoDate: string) => void;
  selectedDate: string;
  today?: string;
}) {
  return (
    <div
      className={compact ? undefined : "overflow-hidden rounded-lg border-t border-l border-border"}
    >
      <div className="grid h-8 grid-cols-7 items-center text-center text-xs text-muted-foreground">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday}>{compact ? weekday.slice(0, 1) : weekday}</span>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {monthCells(selectedDate).map((cell) => {
          const titles = events
            .filter((event) => event.date === cell.date)
            .map((event) => (event.time ? `${event.time} ${event.title}` : event.title));
          return (
            <SchedulingDayCell
              aria-label={`${formatDate(cell.date, { day: "numeric", month: "long" })}${titles.length ? `, ${titles.length} events` : ""}`}
              count={titles.length}
              date={String(cell.day)}
              events={titles}
              key={cell.date}
              onSelect={() => onSelectDate?.(cell.date)}
              presentation={compact ? "compact" : "full"}
              state={cellState(cell.date, cell.outside, selectedDate, today)}
            />
          );
        })}
      </div>
    </div>
  );
}
