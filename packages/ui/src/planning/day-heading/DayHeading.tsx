import type { ComponentProps } from "react";

import { cn } from "cn";

export type DayHeadingProps = ComponentProps<"div"> & {
  date: number;
  selected?: boolean;
  weekday: string;
};

/** Week/day column header with the selected-day treatment. */
export function DayHeading({
  className,
  date,
  selected = false,
  weekday,
  ...props
}: DayHeadingProps) {
  return (
    <div
      className={cn("flex h-16 flex-col items-center justify-center gap-(--spacing-xs)", className)}
      data-slot="planning-day-heading"
      data-state={selected ? "selected" : "default"}
      {...props}
    >
      <p className="text-xs text-muted-foreground">{weekday}</p>
      <span
        className={cn(
          "flex size-7 items-center justify-center rounded-full text-sm font-medium text-foreground",
          selected && "bg-primary text-primary-foreground",
        )}
      >
        {date}
      </span>
    </div>
  );
}
