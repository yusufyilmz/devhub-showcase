import { type ComponentProps, useId } from "react";

import { SectionHeading } from "../../sections/core/section-heading";
import { cn } from "../../styles/cn";
import { WeekDay } from "./WeekDay";

export type WeekSelectorDay = {
  /** Short weekday label, such as "Tue". */
  weekday: string;
  /** Day of the month, such as "8". */
  date: string;
  /** Plan for the day, such as "Leg day". */
  plan?: string;
};

export type WeekSelectorProps = Omit<ComponentProps<"section">, "children" | "onSelect"> & {
  /** The days of the week, in order. */
  days: WeekSelectorDay[];
  /** Index of the selected day in `days`. */
  selectedIndex: number;
  /** Called with the index of the day the user picks. */
  onSelect?: (index: number) => void;
  /** Small label above the heading, such as "This week". */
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
 * Week strip for events, tasks, availability or training. The selected day is summarised above the strip and
 * highlighted in it; picking a day reports its index through `onSelect`.
 */
export function WeekSelector({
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
}: WeekSelectorProps) {
  const headingId = useId();
  const compact = size === "compact";
  return (
    <section
      className={cn(
        "flex w-full min-w-0 flex-col",
        compact ? "gap-5 px-md py-7" : "gap-lg px-[clamp(1rem,50%_-_40rem,5rem)] py-12",
        className,
      )}
      data-size={size}
      data-slot="training-week-selector"
      {...props}
    >
      <div aria-atomic="true" aria-live="polite">
        <SectionHeading
          className="[&_h2]:text-[2.625rem] [&_h2]:leading-[1.15] [&_h2]:text-pretty"
          description={description}
          eyebrow={eyebrow}
          id={headingId}
          level={2}
          title={title}
        />
      </div>
      <fieldset
        className={cn(
          "grid min-w-0",
          compact
            ? "grid-cols-7 gap-xs"
            : "grid-cols-[repeat(auto-fit,minmax(min(100%,9.875rem),1fr))] gap-2.5",
        )}
      >
        <legend className="sr-only">{label}</legend>
        {days.map((day, index) => (
          <WeekDay
            aria-label={
              day.plan ? `${day.weekday} ${day.date}, ${day.plan}` : `${day.weekday} ${day.date}`
            }
            className="w-full min-w-0"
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
