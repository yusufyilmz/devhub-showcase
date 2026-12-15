import type { ComponentProps, ReactNode } from "react";

import { Plus } from "lucide-react";

import { cn } from "@shared/theme/cn";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { Typography } from "../../typography/typography";
import { PlanningEmpty } from "../PlanningEmpty";
import { SchedulingActivityRow, type SchedulingActivityRowState } from "./SchedulingActivityRow";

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
  /** Heading and line shown instead of the activities when there are none. */
  emptyTitle?: string;
  emptyLabel?: string;
  onToggleActivity?: (id: string, completed: boolean) => void;
  /** Opens an activity. Rows get no chevron when omitted. */
  onOpenActivity?: (id: string) => void;
  /** Called when the user adds an activity. Hidden when omitted. */
  onAddActivity?: () => void;
  /** Label for the add button. */
  addLabel?: string;
  /** `compact` suits a phone: tighter padding and no category icons. */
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
  emptyLabel = "Add an activity to start your daily plan.",
  emptyTitle = "Nothing scheduled",
  layout = "wide",
  onAddActivity,
  onOpenActivity,
  onToggleActivity,
  title,
  ...props
}: DailyScheduleProps) {
  const empty = activities.length === 0;
  return (
    <section className={className} data-layout={layout} data-slot="daily-schedule" {...props}>
      <Card
        className={cn("gap-md rounded-2xl", layout === "compact" ? "p-md" : "p-lg")}
        interaction="static"
      >
        <header className="flex items-center justify-between gap-md">
          <div className="min-w-0">
            <Typography as="h2" className="tracking-normal" variant="h3">
              {title}
            </Typography>
            {date ? (
              <Typography as="p" className="leading-5" color="muted" variant="small">
                {date}
              </Typography>
            ) : null}
          </div>
          {onAddActivity && !empty ? (
            <Button onClick={onAddActivity} size="lg">
              <Plus aria-hidden />
              {addLabel}
            </Button>
          ) : null}
        </header>
        {empty ? (
          <PlanningEmpty
            actionLabel={addLabel}
            description={emptyLabel}
            onAction={onAddActivity}
            title={emptyTitle}
          />
        ) : (
          <ul className="flex flex-col divide-y divide-border">
            {activities.map((activity) => (
              <li key={activity.id}>
                <SchedulingActivityRow
                  description={activity.description}
                  icon={activity.icon}
                  layout={layout}
                  onCompletedChange={(done) => onToggleActivity?.(activity.id, done)}
                  onOpen={onOpenActivity ? () => onOpenActivity(activity.id) : undefined}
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
