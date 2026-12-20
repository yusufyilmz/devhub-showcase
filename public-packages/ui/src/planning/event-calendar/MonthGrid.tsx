import { formatDate, monthCells, WEEKDAYS } from "./dates";
import type { CalendarDrag } from "./event-drag";
import { SchedulingDayCell } from "./SchedulingDayCell";
import type { CalendarEvent } from "./types";

type CellState = "default" | "outside" | "selected" | "today";

function cellState(date: string, outside: boolean, selected: string, today?: string): CellState {
  if (date === selected) return "selected";
  if (date === today) return "today";
  return outside ? "outside" : "default";
}

export type MonthGridProps = {
  compact: boolean;
  drag?: CalendarDrag;
  events: CalendarEvent[];
  onSelectDate?: (isoDate: string) => void;
  selectedDate: string;
  today?: string;
};

export function MonthGrid({
  compact,
  drag,
  events,
  onSelectDate,
  selectedDate,
  today,
}: MonthGridProps) {
  return (
    <div className={compact ? undefined : "overflow-hidden rounded-lg border border-border"}>
      <div className="grid h-7 grid-cols-7 items-center text-center text-xs text-muted-foreground">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday}>{compact ? weekday.slice(0, 1) : weekday}</span>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {monthCells(selectedDate).map((cell) => {
          const dayEvents = events.filter((event) => event.date === cell.date);
          const titles = dayEvents.map((event) =>
            event.time ? `${event.time} ${event.title}` : event.title,
          );
          return (
            <SchedulingDayCell
              aria-current={cell.date === today ? "date" : undefined}
              className={
                compact
                  ? "min-h-13 gap-0"
                  : "min-h-28 nth-[7n]:border-r-0 nth-last-[-n+7]:border-b-0"
              }
              count={titles.length}
              data-date={cell.date}
              date={String(cell.day)}
              dateContext={formatDate(cell.date, { month: "long" })}
              eventDragProps={drag ? dayEvents.slice(0, 2).map(drag.source) : undefined}
              events={titles}
              key={cell.date}
              onSelect={() => onSelectDate?.(cell.date)}
              presentation={compact ? "compact" : "full"}
              state={cellState(cell.date, cell.outside, selectedDate, today)}
              {...drag?.target(cell.date)}
            />
          );
        })}
      </div>
    </div>
  );
}
