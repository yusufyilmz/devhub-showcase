"use client";

import { cn } from "cn";

import { Button } from "../../../actions/button";

export type CalendarWeekDay = {
  id: string;
  label: string;
  summary: string;
  muted?: boolean;
};

export type CalendarWeekProps = {
  days: readonly CalendarWeekDay[];
  label: string;
  onSelectDay?: (day: CalendarWeekDay) => void;
  selectedDayId?: string;
};

export function CalendarWeek({ days, label, onSelectDay, selectedDayId }: CalendarWeekProps) {
  return (
    <section
      aria-label={label}
      className="min-w-0 overflow-x-auto rounded-lg border border-border bg-card p-3"
    >
      <ol className="m-0 grid list-none auto-cols-[minmax(7rem,1fr)] grid-flow-col gap-2 p-0">
        {days.map((day) => {
          const content = (
            <>
              <span>{day.label}</span>
              <span className={cn(day.muted && "text-muted-foreground")}>{day.summary}</span>
            </>
          );
          const card =
            "flex min-h-[70px] w-full flex-col gap-2 rounded-lg bg-muted p-2.5 text-start text-sm leading-[21px] font-medium text-foreground";
          return (
            <li className="min-w-0" key={day.id}>
              {onSelectDay ? (
                <Button
                  aria-label={`${day.label} ${day.summary}`}
                  aria-pressed={selectedDayId === undefined ? undefined : day.id === selectedDayId}
                  className={cn(
                    card,
                    "cursor-pointer hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring aria-pressed:ring-2 aria-pressed:ring-ring",
                  )}
                  onClick={() => onSelectDay(day)}
                  type="button"
                  unstyled
                >
                  {content}
                </Button>
              ) : (
                <div className={card}>{content}</div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
