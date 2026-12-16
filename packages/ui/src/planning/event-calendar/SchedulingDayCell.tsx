import { type ComponentProps, Fragment } from "react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";

export type SchedulingDayCellPresentation = "full" | "compact";
export type SchedulingDayCellState = "default" | "today" | "selected" | "outside";

export type SchedulingDayCellProps = Omit<ComponentProps<"button">, "children"> & {
  /** Day of the month, such as "9". */
  date: string;
  presentation?: SchedulingDayCellPresentation;
  state?: SchedulingDayCellState;
  /** Event titles. The full presentation shows the first two. */
  events?: string[];
  /** Drag behavior for the visible event chips, in event order. */
  eventDragProps?: (
    | Pick<ComponentProps<"span">, "draggable" | "onDragEnd" | "onDragStart">
    | undefined
  )[];
  /** Event count, shown in the compact presentation. */
  count?: number;
  /** Extra context for the accessible name, such as the month. Read after the visible text. */
  dateContext?: string;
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
  eventDragProps,
  count,
  moreLabel,
  dateContext,
  onSelect,
  onClick,
  className,
  ...props
}: SchedulingDayCellProps) {
  const isFull = presentation === "full";
  const overflow = moreLabel ?? (events.length > 2 ? `+${events.length - 2} more` : undefined);

  const total = events.length || (isFull ? 0 : (count ?? 0));
  // The accessible name starts with the visible text, in its visible order (WCAG 2.5.3).
  const name = [
    date,
    ...(isFull ? [...events.slice(0, 2), overflow] : []),
    total > 0 ? `${total} ${total === 1 ? "event" : "events"}` : undefined,
    dateContext,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <Button
      aria-label={name}
      aria-pressed={state === "selected"}
      className={cn(
        "flex w-full min-w-0 cursor-pointer flex-col items-start py-xs text-left outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
        isFull ? "min-h-28 gap-xs border-r border-b border-border px-s" : "min-h-14 items-center",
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
      unstyled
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
      {/* The spaces keep the visible pieces separate words for assistive tech. */}{" "}
      {isFull ? (
        <>
          {events.slice(0, 2).map((title, index) => (
            <Fragment key={title}>
              <span
                className="w-full truncate rounded-md border-l-2 border-primary bg-muted px-s text-xs font-medium leading-normal text-foreground draggable:cursor-grab"
                {...eventDragProps?.[index]}
              >
                {title}
              </span>{" "}
            </Fragment>
          ))}
          {overflow ? (
            <span className="text-xs leading-normal text-primary">{overflow}</span>
          ) : null}
        </>
      ) : count && count > 0 ? (
        <span className="text-xs leading-4 text-muted-foreground">{count}</span>
      ) : null}
    </Button>
  );
}
