import type { ComponentProps } from "react";

import { cn } from "cn";

export type SchedulingDayCellPresentation = "full" | "compact";
export type SchedulingDayCellState = "default" | "today" | "selected" | "outside";

export type SchedulingDayCellProps = Omit<ComponentProps<"button">, "children"> & {
  /** Day of the month, such as "9". */
  date: string;
  presentation?: SchedulingDayCellPresentation;
  state?: SchedulingDayCellState;
  /** Event titles. The full presentation shows the first two. */
  events?: string[];
  /** Event count, shown in the compact presentation. */
  count?: number;
  /** Overflow label. Worked out from the events when omitted. */
  moreLabel?: string;
  /** Selection handler; receives the button's click event. */
  onSelect?: SchedulingDayCellProps["onClick"];
};

/** One day in a month grid. Selecting it calls onSelect (or onClick) with the click event. */
export function SchedulingDayCell({
  date,
  presentation = "full",
  state = "default",
  events = [],
  count,
  moreLabel,
  onSelect,
  onClick,
  className,
  ...props
}: SchedulingDayCellProps) {
  const isFull = presentation === "full";
  const overflow = moreLabel ?? (events.length > 2 ? `+${events.length - 2} more` : undefined);

  return (
    <button
      aria-label={`${date}${events.length ? `, ${events.length} events` : ""}`}
      aria-pressed={state === "selected"}
      className={cn(
        "flex w-full min-w-0 cursor-pointer flex-col items-start gap-1 text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
        isFull ? "min-h-24 border-r border-b border-border p-1.5" : "min-h-12 items-center py-1",
        state === "selected" && "bg-muted",
        state === "outside" && "text-muted-foreground",
        className,
      )}
      data-presentation={presentation}
      data-slot="scheduling-day-cell"
      data-state={state}
      onClick={(event) => {
        onClick?.(event);
        onSelect?.(event);
      }}
      type="button"
      {...props}
    >
      <span
        className={cn(
          "flex size-7 items-center justify-center rounded-full text-xs font-medium",
          state === "today" && "border border-primary",
          state === "selected" && "bg-primary text-primary-foreground",
        )}
      >
        {date}
      </span>
      {isFull ? (
        <>
          {events.slice(0, 2).map((title) => (
            <span
              className="w-full truncate rounded-md border-l-2 border-primary bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground"
              key={title}
            >
              {title}
            </span>
          ))}
          {overflow ? <span className="text-xs text-primary">{overflow}</span> : null}
        </>
      ) : count && count > 0 ? (
        <span className="text-xs text-muted-foreground">{count}</span>
      ) : null}
    </button>
  );
}
