/* biome-ignore-all lint/correctness/noComponentHookFactories: day and navigation components are created by design */
"use client";

import "./calendar.css";

import * as React from "react";
import { type DayButton, DayPicker, getDefaultClassNames, labelDayButton } from "react-day-picker";

import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { Button, buttonVariants } from "../../actions/button";
import { EventCalendar, type EventCalendarProps } from "../../planning/event-calendar";
import { cn } from "../../styles/cn";

const calendarButtonMotion =
  "duration-[calc(var(--transition-fast)*var(--motion-scale,1))] ease-(--ease-in-out)";

export type DatePickerProps = React.ComponentProps<typeof DayPicker>;

export type CalendarProps =
  | (DatePickerProps & { presentation?: "picker" })
  | (EventCalendarProps & { presentation: "schedule" });

/** Compatibility entry point. Use DatePicker for form input and EventCalendar for schedules. */
export function Calendar(props: CalendarProps) {
  if (props.presentation === "schedule") {
    const { presentation: _, ...schedule } = props;
    return <EventCalendar {...schedule} />;
  }
  const { presentation: _, ...picker } = props;
  return <DatePicker {...picker} />;
}

/** Pick a date or range. Calendar still accepts the picker and schedule presentations for existing callers. */
export function DatePicker({
  animate = true,
  className,
  classNames,
  captionLayout = "label",
  components,
  formatters,
  labels,
  showOutsideDays = false,
  ...props
}: DatePickerProps) {
  const defaultClassNames = getDefaultClassNames();

  // Keep the 32px arrow targets centered on the shorter caption in the picker master.
  const captionHeight = captionLayout === "label" ? "h-4.5" : "h-8";

  return (
    <DayPicker
      animate={animate}
      captionLayout={captionLayout}
      className={cn(
        "group/calendar w-fit rounded-lg border border-border bg-card px-sm py-s text-foreground shadow-lg [--cell-size:--spacing(7.5)]",
        className,
      )}
      classNames={{
        button_next: cn(
          buttonVariants({ size: "icon", variant: "ghost" }),
          "size-8 p-0 select-none aria-disabled:opacity-50",
          calendarButtonMotion,
          defaultClassNames.button_next,
        ),
        button_previous: cn(
          buttonVariants({ size: "icon", variant: "ghost" }),
          "size-8 p-0 select-none aria-disabled:opacity-50",
          calendarButtonMotion,
          defaultClassNames.button_previous,
        ),
        caption_after_enter: "calendar-month-enter",
        caption_after_exit: "calendar-month-exit",
        caption_before_enter: "calendar-month-enter",
        caption_before_exit: "calendar-month-exit",
        caption_label: cn(
          "text-sm leading-4.5 font-medium select-none",
          captionLayout !== "label" &&
            "inline-flex h-full items-center gap-xs pr-xs pl-s [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
          defaultClassNames.caption_label,
        ),
        day: cn(
          "group/day relative w-(--cell-size) p-0 text-center select-none",
          defaultClassNames.day,
        ),
        disabled: cn("text-muted-foreground", defaultClassNames.disabled),
        dropdown: cn(
          "absolute inset-0 size-full cursor-pointer bg-popover text-popover-foreground opacity-0 disabled:cursor-not-allowed",
          defaultClassNames.dropdown,
        ),
        dropdown_root: cn(
          "relative inline-flex h-full rounded-md border border-input shadow-xs has-focus:border-ring has-focus:ring-2 has-focus:ring-ring/50",
          defaultClassNames.dropdown_root,
        ),
        dropdowns: cn(
          "flex h-full w-full items-center justify-center gap-xs text-sm font-medium",
          defaultClassNames.dropdowns,
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        month: cn("flex w-full flex-col gap-s", defaultClassNames.month),
        month_caption: cn(
          "flex w-full min-w-[calc(7*var(--cell-size)+--spacing(1))] items-center justify-center px-(--cell-size)",
          captionHeight,
          defaultClassNames.month_caption,
        ),
        month_grid: cn("w-fit self-start border-collapse", defaultClassNames.month_grid),
        months: cn("relative flex flex-col gap-md", defaultClassNames.months),
        nav: cn(
          "absolute -inset-x-2 top-0 flex items-center justify-between gap-xs",
          captionHeight,
          defaultClassNames.nav,
        ),
        outside: cn("text-muted-foreground", defaultClassNames.outside),
        range_end: cn("rounded-r-md bg-accent", defaultClassNames.range_end),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_start: cn("rounded-l-md bg-accent", defaultClassNames.range_start),
        root: cn("w-fit", defaultClassNames.root),
        today: cn(
          "rounded-md bg-accent text-accent-foreground data-[selected=true]:rounded-none",
          defaultClassNames.today,
        ),
        week: cn("mt-s flex", defaultClassNames.week),
        week_number: cn("text-xs text-muted-foreground select-none", defaultClassNames.week_number),
        week_number_header: cn("w-(--cell-size) select-none", defaultClassNames.week_number_header),
        weekday: cn(
          "w-(--cell-size) rounded-md text-center text-xs font-normal text-muted-foreground select-none",
          defaultClassNames.weekday,
        ),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weeks_after_enter: "calendar-month-enter",
        weeks_after_exit: "calendar-month-exit",
        weeks_before_enter: "calendar-month-enter",
        weeks_before_exit: "calendar-month-exit",
        ...classNames,
      }}
      components={{
        Chevron: ({ className: chevronClassName, orientation, ...chevronProps }) => {
          if (orientation === "left") {
            return (
              <ChevronLeftIcon
                aria-hidden="true"
                className={cn("size-4", chevronClassName)}
                {...chevronProps}
              />
            );
          }
          if (orientation === "right") {
            return (
              <ChevronRightIcon
                aria-hidden="true"
                className={cn("size-4", chevronClassName)}
                {...chevronProps}
              />
            );
          }
          return (
            <ChevronDownIcon
              aria-hidden="true"
              className={cn("size-4", chevronClassName)}
              {...chevronProps}
            />
          );
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...weekProps }) => (
          <td {...weekProps}>
            <div className="flex min-h-6.75 w-(--cell-size) items-center justify-center text-center">
              {children}
            </div>
          </td>
        ),
        ...components,
      }}
      data-slot="calendar"
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString("default", { month: "short" }),
        formatWeekdayName: (date, options, dateLib) =>
          dateLib?.format(date, "EEEEE") ??
          new Intl.DateTimeFormat(options?.locale?.code, { weekday: "narrow" }).format(date),
        ...formatters,
      }}
      labels={{
        // Starts the spoken name with the visible day number (WCAG 2.5.3).
        labelDayButton: (date, modifiers, options, dateLib) => {
          const visible = dateLib
            ? (formatters?.formatDay?.(date, options, dateLib) ?? dateLib.format(date, "d"))
            : date.getDate();
          return `${visible}, ${labelDayButton(date, modifiers, options, dateLib)}`;
        },
        ...labels,
      }}
      showOutsideDays={showOutsideDays}
      {...props}
    />
  );
}

export function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames();
  const ref = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (modifiers.focused) {
      ref.current?.focus();
    }
  }, [modifiers.focused]);

  return (
    <Button
      className={cn(
        "flex size-auto min-h-6.75 w-full flex-col rounded-md text-xs disabled:bg-transparent disabled:opacity-70 gap-xs leading-none font-normal text-foreground group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-2 group-data-[focused=true]/day:ring-ring data-[range-end=true]:rounded-md data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:rounded-md data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground [&>span]:text-xs [&>span]:opacity-70",
        modifiers.outside && "text-muted-foreground",
        calendarButtonMotion,
        defaultClassNames.day,
        className,
      )}
      data-day={day.date.toLocaleDateString()}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      data-range-start={modifiers.range_start}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      ref={ref}
      size="icon"
      variant="ghost"
      {...props}
    />
  );
}
