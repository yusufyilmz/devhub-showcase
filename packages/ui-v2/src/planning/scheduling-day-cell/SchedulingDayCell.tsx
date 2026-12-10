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
  /** Overflow label, such as "+2 more". Shown only when provided. */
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

  return (
    <button
      aria-label={`${date}${events.length ? `, ${events.length} events` : ""}`}
      aria-pressed={state === "selected"}
      className={cn(
        "flex min-h-28 w-full flex-col items-start gap-1 rounded-lg p-(--spacing-xs) text-left",
        !isFull && "min-h-0 items-center",
        state === "selected" && "bg-muted",
        state === "outside" && "opacity-50",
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
          "flex size-7 items-center justify-center rounded-full text-xs font-medium text-foreground",
          state === "today" && "bg-primary text-primary-foreground",
        )}
      >
        {date}
      </span>
      {isFull ? (
        <>
          {events.slice(0, 2).map((title) => (
            <span
              className="w-full truncate rounded-lg bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-foreground"
              key={title}
            >
              {title}
            </span>
          ))}
          {moreLabel ? <span className="text-xs text-primary">{moreLabel}</span> : null}
        </>
      ) : count && count > 0 ? (
        <span className="text-xs text-muted-foreground">{count}</span>
      ) : null}
    </button>
  );
}
