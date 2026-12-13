import type { ComponentProps } from "react";

import { cn } from "cn";

import { StudioButton } from "../../actions/studio-button";
import { Event } from "../event";

export type DayCellEvent = { id: string; title: string };

export type DayCellProps = Omit<ComponentProps<"button">, "children"> & {
  date: number;
  events?: DayCellEvent[];
  presentation?: "full" | "compact";
  state?: "default" | "today" | "selected" | "outside";
};

const MAX_VISIBLE = 2;

/** Month-grid date cell. Today is outlined, selected is filled, outside is muted. */
export function DayCell({
  className,
  date,
  events = [],
  presentation = "full",
  state = "default",
  type = "button",
  ...props
}: DayCellProps) {
  const selected = state === "selected";
  const hidden = Math.max(0, events.length - MAX_VISIBLE);

  return (
    <StudioButton
      aria-current={state === "today" ? "date" : undefined}
      aria-pressed={selected}
      className={cn(
        "flex flex-col items-start gap-(--spacing-xs) border-r border-b border-border px-(--spacing-s) py-(--spacing-xs) text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        presentation === "full" ? "min-h-28" : "min-h-14 items-center",
        selected && "bg-accent",
        className,
      )}
      data-slot="planning-day-cell"
      data-state={state}
      type={type}
      variant="unstyled"
      {...props}
    >
      <span
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-medium",
          state === "outside" ? "text-muted-foreground" : "text-foreground",
          state === "today" && "border border-primary",
          selected && "bg-primary text-primary-foreground",
        )}
      >
        {date}
      </span>
      {presentation === "full" ? (
        <>
          {events.slice(0, MAX_VISIBLE).map((event) => (
            <Event className="w-full" key={event.id} title={event.title} />
          ))}
          {hidden > 0 ? <span className="text-xs text-primary">+{hidden} more</span> : null}
        </>
      ) : events.length > 0 ? (
        <span className="text-xs text-muted-foreground">{events.length}</span>
      ) : null}
    </StudioButton>
  );
}
