import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";

export const weekDayVariants = cva(
  "flex flex-col border text-left motion-safe:transition-colors motion-duration-fast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  {
    defaultVariants: { selected: false, size: "wide" },
    variants: {
      selected: {
        false: "border-border bg-card text-card-foreground",
        true: "border-primary bg-primary text-primary-foreground",
      },
      size: {
        compact: "min-h-[67px] w-11 items-center justify-center gap-px rounded-lg py-[9px]",
        wide: "min-h-[114px] w-[158px] gap-xs rounded-xl px-sm py-3.5 wrap-anywhere",
      },
    },
  },
);

export type WeekDayProps = Omit<ComponentProps<"button">, "children"> &
  VariantProps<typeof weekDayVariants> & {
    /** Short weekday label, such as "Tue". */
    weekday: string;
    /** Day of the month, such as "8". */
    date: string;
    /** Plan for the day, such as "Leg day". Shown only in the wide size. */
    plan?: string;
  };

/**
 * One day in the week selector. `wide` shows the weekday, date and plan; `compact`
 * keeps only the weekday and date. The selected day uses the primary fill.
 */
export function WeekDay({
  className,
  date,
  plan,
  selected,
  size,
  type = "button",
  weekday,
  ...props
}: WeekDayProps) {
  const resolvedSize = size ?? "wide";
  const isSelected = selected ?? false;
  const muted = isSelected ? "text-primary-foreground" : "text-muted-foreground";
  return (
    <Button
      aria-pressed={isSelected}
      className={cn(weekDayVariants({ selected: isSelected, size: resolvedSize }), className)}
      data-selected={isSelected}
      data-size={resolvedSize}
      data-slot="training-week-day"
      type={type}
      unstyled
      {...props}
    >
      <span
        className={cn(
          resolvedSize === "compact" ? "text-xs leading-5" : "text-sm leading-5",
          muted,
        )}
      >
        {weekday}
      </span>{" "}
      <span
        className={cn(
          "font-semibold",
          resolvedSize === "compact" ? "text-xl leading-[26px]" : "text-[30px] leading-9",
        )}
      >
        {date}
      </span>
      {resolvedSize === "wide" && plan ? (
        <>
          {" "}
          <span className="text-sm leading-5">{plan}</span>
        </>
      ) : null}
    </Button>
  );
}

// Public names retained for existing training plans.
export {
  WeekDay as TrainingWeekDay,
  type WeekDayProps as TrainingWeekDayProps,
  weekDayVariants as trainingWeekDayVariants,
};
