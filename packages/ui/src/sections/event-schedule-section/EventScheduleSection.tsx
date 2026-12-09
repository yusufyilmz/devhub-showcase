"use client";

import { useId, useState } from "react";

import { Button } from "../../actions/button";
import { SectionHeading } from "../../typography";

type ScheduleEntry = {
  id: string;
  title: string;
  time: string;
  dateTime?: string;
  attribution?: string;
  location?: string;
};

export type EventScheduleSectionProps = {
  id?: string;
  title: string;
  daysLabel: string;
  emptyLabel: string;
  initialDayId?: string;
  days: readonly {
    id: string;
    label: string;
    description?: string;
    entries: readonly ScheduleEntry[];
  }[];
};

export function EventScheduleSection({
  id,
  title,
  daysLabel,
  emptyLabel,
  initialDayId,
  days,
}: EventScheduleSectionProps) {
  const headingId = useId();
  const scheduleId = useId();
  const [picked, setPicked] = useState(initialDayId);
  const current = days.find((day) => day.id === picked) ?? days[0];
  return (
    <section
      aria-labelledby={headingId}
      className="@container min-w-0 bg-background text-foreground wrap-anywhere"
      data-section-type="event-schedule"
      id={id}
    >
      <div className="grid min-w-0 gap-md py-xl @min-[55rem]:py-16">
        <header className="flex min-w-0 flex-wrap items-start justify-between gap-sm">
          <SectionHeading
            description={current?.description}
            id={headingId}
            level={2}
            title={title}
            variant="display-sm"
          />
          {days.length > 1 && (
            <fieldset className="flex min-w-0 flex-wrap gap-xs">
              <legend className="sr-only">{daysLabel}</legend>
              {days.map((day) => (
                <Button
                  aria-controls={scheduleId}
                  aria-pressed={day.id === current?.id}
                  className="h-11 rounded-full px-3"
                  key={day.id}
                  onClick={() => setPicked(day.id)}
                  size="sm"
                  type="button"
                  variant={day.id === current?.id ? "default" : "outline"}
                >
                  {day.label}
                </Button>
              ))}
            </fieldset>
          )}
        </header>
        <div aria-live="polite" id={scheduleId}>
          {current?.entries.length ? (
            // biome-ignore lint/a11y/noRedundantRoles: Preserve the agenda list semantics in Safari.
            <ol className="m-0 list-none border-y border-border p-0" role="list">
              {current.entries.map((entry) => (
                <li
                  className="grid min-w-0 grid-cols-[minmax(3rem,0.2fr)_minmax(0,1fr)] items-start gap-x-sm gap-y-xs border-border py-md [&+li]:border-t @min-[55rem]:grid-cols-[minmax(5rem,0.13fr)_minmax(0,1fr)_minmax(8rem,0.2fr)] @min-[55rem]:gap-x-lg"
                  key={entry.id}
                >
                  <time className="font-mono text-primary" dateTime={entry.dateTime}>
                    {entry.time}
                  </time>
                  <div className="grid min-w-0 gap-xs">
                    <h3 className="font-semibold leading-tight @min-[55rem]:text-xl">
                      {entry.title}
                    </h3>
                    {entry.attribution && (
                      <p className="text-sm text-muted-foreground">{entry.attribution}</p>
                    )}
                  </div>
                  {entry.location && (
                    <p className="col-start-2 text-sm text-muted-foreground @min-[55rem]:col-start-3 @min-[55rem]:text-end">
                      {entry.location}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-muted-foreground">{emptyLabel}</p>
          )}
        </div>
      </div>
    </section>
  );
}
