import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

export const trainingWeekDayVariants = cva("flex flex-col border text-left transition-colors", {
  defaultVariants: { selected: false, size: "wide" },
  variants: {
    selected: {
      false: "border-border bg-card text-card-foreground",
      true: "border-primary bg-primary text-primary-foreground",
    },
    size: {
      compact: "h-[67px] w-11 gap-1 rounded-lg px-[9px] py-0",
      wide: "h-[114px] w-[158px] gap-1 rounded-xl px-3 py-3.5",
    },
  },
});

export type TrainingWeekDayProps = Omit<ComponentProps<"button">, "children"> &
  VariantProps<typeof trainingWeekDayVariants> & {
    /** Short weekday label, such as "Tue". */
    weekday: string;
    /** Day of the month, such as "8". */
    date: string;
    /** Plan for the day, such as "Leg day". Shown only in the wide size. */
    plan?: string;
  };

/**
 * One day in the training week selector. `wide` shows the weekday, date and plan; `compact`
 * keeps only the weekday and date. The selected day uses the primary fill.
 */
export function TrainingWeekDay({
  className,
  date,
  plan,
  selected,
  size,
  type = "button",
  weekday,
  ...props
}: TrainingWeekDayProps) {
  const resolvedSize = size ?? "wide";
  const isSelected = selected ?? false;
  const muted = isSelected ? "text-primary-foreground" : "text-muted-foreground";
  return (
    <button
      aria-pressed={isSelected}
      className={cn(
        trainingWeekDayVariants({ selected: isSelected, size: resolvedSize }),
        className,
      )}
      data-selected={isSelected}
      data-size={resolvedSize}
      data-slot="training-week-day"
      type={type}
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
    </button>
  );
}
