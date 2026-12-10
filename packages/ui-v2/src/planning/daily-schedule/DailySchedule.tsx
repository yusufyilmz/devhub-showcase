import type { ComponentProps, ReactNode } from "react";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { SchedulingActivityRow, type SchedulingActivityRowState } from "../scheduling-activity-row";

export type DailyScheduleActivity = {
  id: string;
  time: string;
  title: string;
  description?: string;
  state?: SchedulingActivityRowState;
  /** Icon for the activity category, such as a lucide icon. */
  icon?: ReactNode;
};

export type DailyScheduleProps = Omit<ComponentProps<"section">, "children"> & {
  /** Heading, such as "Daily schedule". */
  title: string;
  /** Date line, such as "Tuesday, 8 December". */
  date?: string;
  /** Activities for the day, already sorted by time. */
  activities: DailyScheduleActivity[];
  /** Shown instead of the activities when there are none. */
  emptyLabel?: string;
  /** Called when the user adds an activity. Hidden when omitted. */
  onAddActivity?: () => void;
  /** Label for the add button. */
  addLabel?: string;
  /** `wide` shows descriptions; `compact` hides them. */
  layout?: "wide" | "compact";
};

/**
 * The activities planned for one day, with an action to add another. Presentation only: the
 * list, the date and the add action all come from the caller.
 */
export function DailySchedule({
  activities,
  addLabel = "Add task",
  className,
  date,
  emptyLabel = "Nothing planned yet.",
  layout = "wide",
  onAddActivity,
  title,
  ...props
}: DailyScheduleProps) {
  return (
    <section className={className} data-layout={layout} data-slot="daily-schedule" {...props}>
      <Card className="flex flex-col gap-4 p-6">
        <header className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl leading-7 font-semibold text-foreground">{title}</h2>
            {date ? <p className="text-sm leading-5 text-muted-foreground">{date}</p> : null}
          </div>
          {onAddActivity ? (
            <Button onClick={onAddActivity} size="default">
              {addLabel}
            </Button>
          ) : null}
        </header>
        {activities.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">{emptyLabel}</p>
        ) : (
          <ul className="flex flex-col divide-y divide-border">
            {activities.map((activity) => (
              <li key={activity.id}>
                <SchedulingActivityRow
                  description={layout === "wide" ? activity.description : undefined}
                  icon={activity.icon}
                  layout={layout}
                  state={activity.state}
                  time={activity.time}
                  title={activity.title}
                />
              </li>
            ))}
          </ul>
        )}
      </Card>
    </section>
  );
}
