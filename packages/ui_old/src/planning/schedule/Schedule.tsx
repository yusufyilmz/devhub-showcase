"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { CalendarDays, Plus } from "lucide-react";

import { Button } from "../../actions/button";
import { ActivityRow, type ActivityRowProps } from "../activity-row";
import { AgendaEntry, type AgendaEntryProps } from "../agenda-entry";

type EmptyProps = {
  actionLabel: string;
  description: string;
  onAction?: () => void;
  title: string;
};

function EmptyState({ actionLabel, description, onAction, title }: EmptyProps) {
  return (
    <div className="flex flex-col items-center gap-(--spacing-md) py-(--spacing-lg) text-center">
      <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-primary">
        <CalendarDays className="size-5" />
      </span>
      <div className="flex flex-col gap-(--spacing-xs)">
        <p className="text-base font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {onAction ? (
        <Button onClick={onAction} size="sm">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

function Surface({
  children,
  className,
  layout,
}: {
  children: ReactNode;
  className?: string;
  layout: string;
}) {
  return (
    <section
      className={cn(
        "flex flex-col gap-(--spacing-md) rounded-2xl border border-border bg-card p-(--spacing-lg)",
        layout === "compact" && "p-(--spacing-md)",
        className,
      )}
      data-layout={layout}
    >
      {children}
    </section>
  );
}

export type DailyScheduleProps = {
  activities: (Omit<ActivityRowProps, "layout"> & { id: string })[];
  className?: string;
  date?: string;
  layout?: "wide" | "compact";
  onAdd?: () => void;
  title?: string;
};

/** Daily schedule: heading, add-activity action and a list of activity rows. */
export function DailySchedule({
  activities,
  className,
  date,
  layout = "wide",
  onAdd,
  title = "Today",
}: DailyScheduleProps) {
  return (
    <Surface className={className} layout={layout}>
      <header className="flex items-center gap-(--spacing-sm)">
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="text-2xl leading-tight font-semibold text-foreground">{title}</h2>
          {date ? <p className="text-sm text-muted-foreground">{date}</p> : null}
        </div>
        {onAdd && activities.length > 0 ? (
          <Button aria-label="Add activity" onClick={onAdd} size="icon" variant="outline">
            <Plus />
          </Button>
        ) : null}
      </header>
      {activities.length === 0 ? (
        <EmptyState
          actionLabel="Add"
          description="Add an activity to start planning your day."
          onAction={onAdd}
          title="Nothing scheduled"
        />
      ) : (
        <div className="flex flex-col">
          {activities.map(({ id, ...row }) => (
            <ActivityRow key={id} layout={layout} {...row} />
          ))}
        </div>
      )}
    </Surface>
  );
}

export type AgendaProps = {
  className?: string;
  date?: string;
  entries: (AgendaEntryProps & { id: string })[];
  layout?: "wide" | "compact";
  onNewEvent?: () => void;
  onViewCalendar?: () => void;
  timezone?: string;
  title?: string;
};

/** Agenda list with heading, empty state and footer. */
export function Agenda({
  className,
  date,
  entries,
  layout = "wide",
  onNewEvent,
  onViewCalendar,
  timezone,
  title = "Agenda",
}: AgendaProps) {
  const compact = layout === "compact";
  return (
    <Surface className={className} layout={layout}>
      <header className="flex items-center gap-(--spacing-sm)">
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="text-2xl leading-tight font-semibold text-foreground">{title}</h2>
          {date ? <p className="text-sm text-muted-foreground">{date}</p> : null}
        </div>
        {onNewEvent ? (
          <Button
            aria-label={compact ? "New event" : undefined}
            onClick={onNewEvent}
            size={compact ? "icon" : "default"}
          >
            <Plus />
            {compact ? null : "New event"}
          </Button>
        ) : null}
      </header>
      {entries.length === 0 ? (
        <EmptyState
          actionLabel="New event"
          description="Nothing planned. Add an event to see it here."
          onAction={onNewEvent}
          title="No events"
        />
      ) : (
        <div className="flex flex-col">
          {entries.map(({ id, ...entry }) => (
            <AgendaEntry key={id} {...entry} />
          ))}
        </div>
      )}
      <footer className="flex items-center gap-(--spacing-s)">
        <p className="min-w-0 flex-1 text-xs text-muted-foreground">{timezone}</p>
        {onViewCalendar ? (
          <Button onClick={onViewCalendar} size="sm" variant="ghost">
            View calendar
          </Button>
        ) : null}
      </footer>
    </Surface>
  );
}
