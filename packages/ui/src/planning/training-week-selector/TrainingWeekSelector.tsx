import type { ComponentProps } from "react";

import { cn } from "cn";

import { TrainingWeekDay } from "../training-week-day";

export type TrainingWeekSelectorDay = {
  /** Short weekday label, such as "Tue". */
  weekday: string;
  /** Day of the month, such as "8". */
  date: string;
  /** Plan for the day, such as "Leg day". */
  plan?: string;
};

export type TrainingWeekSelectorProps = Omit<ComponentProps<"section">, "children" | "onSelect"> & {
  /** The days of the training week, in order. */
  days: TrainingWeekSelectorDay[];
  /** Index of the selected day in `days`. */
  selectedIndex: number;
  /** Called with the index of the day the user picks. */
  onSelect?: (index: number) => void;
  /** Small label above the heading, such as "Training week". */
  eyebrow: string;
  /** Heading for the selected day, such as "Tuesday, 8 December". */
  title: string;
  /** Supporting line for the selected day, such as its plan. */
  description?: string;
  /** `wide` shows plans on each day; `compact` shows the weekday and date only. */
  size?: "wide" | "compact";
  /** Accessible label for the day picker group. */
  label?: string;
};

/**
 * Week strip for a training plan. The selected day is summarised above the strip and
 * highlighted in it; picking a day reports its index through `onSelect`.
 */
export function TrainingWeekSelector({
  className,
  days,
  description,
  eyebrow,
  label = "Choose a day",
  onSelect,
  selectedIndex,
  size = "wide",
  title,
  ...props
}: TrainingWeekSelectorProps) {
  return (
    <section
      className={cn("flex w-full flex-col gap-6", className)}
      data-size={size}
      data-slot="training-week-selector"
      {...props}
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm leading-5 text-muted-foreground">{eyebrow}</p>
        <div className="flex flex-col gap-3">
          <h2 className="text-[30px] leading-9 font-semibold text-foreground">{title}</h2>
          {description ? (
            <p className="text-base leading-6 text-muted-foreground">{description}</p>
          ) : null}
        </div>
      </div>
      <fieldset
        className={cn(
          "min-w-0",
          size === "compact"
            ? "grid max-w-sm grid-cols-7 gap-(--spacing-xs)"
            : "flex flex-wrap gap-2.5",
        )}
      >
        <legend className="sr-only">{label}</legend>
        {days.map((day, index) => (
          <TrainingWeekDay
            aria-label={
              day.plan ? `${day.weekday} ${day.date}, ${day.plan}` : `${day.weekday} ${day.date}`
            }
            className={
              size === "compact" ? "w-full min-w-0 items-center justify-center px-0" : undefined
            }
            date={day.date}
            key={`${day.weekday}-${day.date}`}
            onClick={() => onSelect?.(index)}
            plan={day.plan}
            selected={index === selectedIndex}
            size={size}
            weekday={day.weekday}
          />
        ))}
      </fieldset>
    </section>
  );
}
