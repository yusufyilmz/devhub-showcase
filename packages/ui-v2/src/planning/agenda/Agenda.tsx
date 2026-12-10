import type { ComponentProps } from "react";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { SchedulingAgendaEntry, type SchedulingAgendaEntryState } from "../scheduling-agenda-entry";

export type AgendaEntry = {
  id: string;
  time: string;
  title: string;
  detail?: string;
  state?: SchedulingAgendaEntryState;
};

export type AgendaProps = Omit<ComponentProps<"section">, "children"> & {
  /** Heading, such as "Agenda". */
  title: string;
  /** Day shown under the heading, such as "Wednesday, 9 December". */
  date: string;
  /** Entries for the day, already sorted by time. */
  entries: AgendaEntry[];
  /** Shown instead of the entries when there are none. */
  emptyLabel?: string;
  /** Time zone name shown in the footer. */
  timezone?: string;
  /** Called when the user asks to create an event. Hidden when omitted. */
  onNewEvent?: () => void;
  /** Called when the user opens the full calendar. Hidden when omitted. */
  onViewCalendar?: () => void;
};

/**
 * The events for one day as a card list. Presentation only: entries and actions come from
 * the caller.
 */
export function Agenda({
  className,
  date,
  emptyLabel = "No events planned for this day.",
  entries,
  onNewEvent,
  onViewCalendar,
  timezone,
  title,
  ...props
}: AgendaProps) {
  return (
    <section className={className} data-slot="agenda" {...props}>
      <Card className="flex flex-col gap-4 p-6">
        <header className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl leading-7 font-semibold text-foreground">{title}</h2>
            <p className="text-sm leading-5 text-muted-foreground">{date}</p>
          </div>
          {onNewEvent ? (
            <Button onClick={onNewEvent} size="default">
              New event
            </Button>
          ) : null}
        </header>
        {entries.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">{emptyLabel}</p>
        ) : (
          <ul className="flex flex-col divide-y divide-border">
            {entries.map((entry) => (
              <li key={entry.id}>
                <SchedulingAgendaEntry
                  detail={entry.detail}
                  state={entry.state}
                  time={entry.time}
                  title={entry.title}
                />
              </li>
            ))}
          </ul>
        )}
        {timezone || onViewCalendar ? (
          <footer className="flex items-center justify-between gap-4 pt-2">
            {timezone ? (
              <span className="text-sm text-muted-foreground">{timezone}</span>
            ) : (
              <span />
            )}
            {onViewCalendar ? (
              <Button onClick={onViewCalendar} variant="outline">
                View calendar
              </Button>
            ) : null}
          </footer>
        ) : null}
      </Card>
    </section>
  );
}
