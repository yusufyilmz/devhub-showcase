"use client";

import "./weekly-event-schedule.css";

import { useId, useState } from "react";

import { Button } from "../../../actions/button";
import { SectionHeading } from "../../../typography";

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
  layout?: "agenda";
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

export type WeeklyEventScheduleSectionProps = {
  id?: string;
  layout: "weekly-sessions";
  note?: string;
  hideColumnLabels?: boolean;
  title: string;
  description?: string;
  emptyLabel: string;
  labels: { day: string; time: string; session: string; availability: string };
  sessions: readonly (Pick<ScheduleEntry, "dateTime" | "id" | "time" | "title"> & {
    day: string;
    availability: string;
  })[];
};

export function EventScheduleSection(
  props: EventScheduleSectionProps | WeeklyEventScheduleSectionProps,
) {
  return props.layout === "weekly-sessions" ? (
    <WeeklySessions {...props} />
  ) : (
    <EventAgenda {...props} />
  );
}

export function WeeklySessions({
  description,
  hideColumnLabels,
  note,
  emptyLabel,
  id,
  labels,
  sessions,
  title,
}: Omit<WeeklyEventScheduleSectionProps, "layout">) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="weekly-event-schedule grid min-w-0 gap-lg py-xl wrap-anywhere"
      data-section-layout="weekly-sessions"
      data-section-type="event-schedule"
      id={id}
    >
      <SectionHeading description={description} id={headingId} level={2} title={title} />
      {sessions.length > 0 ? (
        <table aria-labelledby={headingId} className="weekly-event-schedule-table">
          <colgroup>
            <col className="w-[18%]" />
            <col className="w-[19%]" />
            <col className="w-[39%]" />
            <col className="w-[24%]" />
          </colgroup>
          <thead className={hideColumnLabels ? "sr-only" : undefined}>
            <tr>
              <th scope="col">{labels.day}</th>
              <th scope="col">{labels.time}</th>
              <th scope="col">{labels.session}</th>
              <th scope="col">{labels.availability}</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <tr key={session.id}>
                <td>{session.day}</td>
                <td>
                  <time dateTime={session.dateTime}>{session.time}</time>
                </td>
                <th scope="row">{session.title}</th>
                <td>{session.availability}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-muted-foreground">{emptyLabel}</p>
      )}
      {note && <p className="text-sm text-muted-foreground">{note}</p>}
    </section>
  );
}

function EventAgenda({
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
