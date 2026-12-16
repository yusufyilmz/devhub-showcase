import { cn } from "@shared/theme/cn";

export type SchedulingDayHeadingState = "default" | "selected";

export type SchedulingDayHeadingProps = {
  /** Short weekday name, such as "Wed". */
  weekday: string;
  /** Day of the month, such as "9". */
  date: string;
  state?: SchedulingDayHeadingState;
  className?: string;
};

/** Column heading for a day in a week or agenda view: weekday above a date marker. */
export function SchedulingDayHeading({
  weekday,
  date,
  state = "default",
  className,
}: SchedulingDayHeadingProps) {
  return (
    <div
      className={cn("flex min-h-16 flex-col items-center justify-center gap-xs", className)}
      data-slot="scheduling-day-heading"
      data-state={state}
    >
      <span className="text-xs leading-normal text-muted-foreground">{weekday}</span>{" "}
      <span
        className={cn(
          "flex size-7 items-center justify-center rounded-full text-sm font-medium text-foreground",
          state === "selected" && "bg-primary text-primary-foreground",
        )}
      >
        {date}
      </span>
    </div>
  );
}
