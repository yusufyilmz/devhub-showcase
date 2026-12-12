"use client";

import { useId } from "react";

import { cn } from "cn";

import { Button } from "../../../actions/button";
import { Card } from "../../../cards";
import { Badge } from "../../../core/badge";
import { Checkbox } from "../../../forms/checkbox/checkbox";
import { Label } from "../../../forms/label";
import { ActivityRow, type ActivityRowProps } from "../../../planning/activity-row";
import { SectionHeading } from "../../../typography";
import { SectionFrame } from "../../section/section-frame";

type AgendaActivity = Omit<ActivityRowProps, "onOpen" | "onToggleComplete"> & { id: string };

export interface FitnessAgendaSectionProps {
  activities: readonly AgendaActivity[];
  completedLabel?: string;
  description?: string;
  eyebrow?: string;
  focusedActivityId?: string;
  layout?: "daily-schedule" | "workout-focus";
  markCompleteLabel?: string;
  onOpen: (activityId: string) => void;
  onToggleComplete: (activityId: string, completed: boolean) => void;
  title: string;
  workoutLabel?: string;
}

type AgendaActions = Pick<FitnessAgendaSectionProps, "onOpen" | "onToggleComplete">;

function ScheduleActivity({
  activity,
  completedLabel,
  onOpen,
  onToggleComplete,
}: AgendaActions & { activity: AgendaActivity; completedLabel: string }) {
  const { className, completed = false, description, icon, id, layout, time, title } = activity;
  return (
    <div
      className={cn(
        "flex min-h-[4.4375rem] min-w-0 items-center gap-2.5 py-sm @min-[40rem]:min-h-[5.125rem] @min-[40rem]:gap-[1.125rem]",
        className,
      )}
      data-slot="fitness-agenda-schedule-row"
    >
      <span className="flex min-h-11 w-4 shrink-0 items-center">
        <Checkbox
          aria-label={`Complete ${title}`}
          checked={completed}
          className="relative before:absolute before:-inset-3.5"
          onCheckedChange={(checked) => onToggleComplete(id, checked === true)}
        />
      </span>
      {icon && layout !== "compact" && (
        <span
          aria-hidden="true"
          className="hidden size-5 shrink-0 items-center justify-center text-primary @min-[40rem]:flex"
        >
          {icon}
        </span>
      )}
      <div className="grid min-w-0 flex-1 justify-items-start gap-0.5">
        <Button
          aria-label={`Open ${title}`}
          className={cn(
            "h-auto min-w-0 max-w-full justify-start whitespace-normal p-0 text-start text-base leading-tight font-medium wrap-anywhere hover:bg-transparent hover:underline @min-[40rem]:text-xl",
            completed && "text-muted-foreground line-through",
          )}
          onClick={() => onOpen(id)}
          type="button"
          variant="ghost"
        >
          {title}
        </Button>
        {description && (
          <p className="m-0 text-sm text-muted-foreground wrap-anywhere">{description}</p>
        )}
      </div>
      {completed && completedLabel && layout !== "compact" && (
        <Badge
          className="hidden bg-muted text-foreground @min-[40rem]:inline-flex"
          variant="secondary"
        >
          {completedLabel}
        </Badge>
      )}
      <span className="shrink-0 text-base font-semibold text-primary tabular-nums @min-[40rem]:text-lg">
        {time}
      </span>
    </div>
  );
}

function FeaturedWorkout({
  activity,
  markCompleteLabel,
  onOpen,
  onToggleComplete,
  workoutLabel,
}: AgendaActions & { activity: AgendaActivity; markCompleteLabel: string; workoutLabel: string }) {
  const { completed = false, description, icon, id, time, title } = activity;
  const headingId = useId();
  const checkboxId = useId();

  return (
    <Card
      asChild
      className="grid min-w-0 content-start gap-s rounded-2xl p-[1.375rem] pb-4 @min-[56rem]:p-8 @min-[56rem]:pb-5"
      interaction="static"
      layout="plain"
      variant="default"
    >
      <article aria-labelledby={headingId} data-slot="fitness-agenda-featured-workout">
        <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-xs">
          <div className="flex min-w-0 items-center gap-s text-primary">
            {icon && (
              <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center">
                {icon}
              </span>
            )}
            <p className="m-0 font-mono text-xs font-medium tracking-widest uppercase">
              {workoutLabel}
            </p>
          </div>
          <p className="m-0 text-sm font-medium text-muted-foreground tabular-nums">{time}</p>
        </div>
        <div className="grid min-w-0 gap-0.5">
          <h3 className="m-0" id={headingId}>
            <Button
              className="h-auto min-w-0 max-w-full justify-start whitespace-normal p-0 text-start text-4xl leading-tight font-semibold tracking-tight wrap-anywhere hover:bg-transparent hover:underline @min-[56rem]:text-5xl"
              onClick={() => onOpen(id)}
              type="button"
              variant="ghost"
            >
              {title}
            </Button>
          </h3>
          {description && (
            <p className="m-0 text-base text-muted-foreground wrap-anywhere">{description}</p>
          )}
        </div>
        <Label
          className="flex min-h-11 w-fit cursor-pointer items-center gap-sm text-sm font-medium text-muted-foreground"
          htmlFor={checkboxId}
          unstyled
        >
          <Checkbox
            aria-label={markCompleteLabel}
            checked={completed}
            id={checkboxId}
            onCheckedChange={(checked) => onToggleComplete(id, checked === true)}
          />
          {markCompleteLabel}
        </Label>
      </article>
    </Card>
  );
}

function AgendaRows({
  activities,
  completedLabel,
  layout,
  onOpen,
  onToggleComplete,
}: AgendaActions &
  Pick<FitnessAgendaSectionProps, "activities" | "layout"> & { completedLabel: string }) {
  if (!activities.length) return null;
  const companions = layout === "workout-focus";

  return (
    <ol
      className={cn(
        "m-0 min-w-0 list-none p-0",
        !companions && "divide-y divide-border border-t border-border",
      )}
      data-slot="fitness-agenda-rows"
    >
      {activities.map((activity) => (
        <li className="relative min-w-0" key={activity.id}>
          {companions ? (
            <>
              <ActivityRow
                {...activity}
                className={cn(
                  "min-h-[4.125rem] min-w-0 [&_p]:wrap-anywhere [&>div>p:first-child]:no-underline @max-[40rem]:[&>span:nth-child(2)]:hidden",
                  activity.completed && completedLabel && "@min-[40rem]:[&>div]:pe-12",
                  activity.className,
                )}
                onOpen={() => onOpen(activity.id)}
                onToggleComplete={(completed) => onToggleComplete(activity.id, completed)}
              />
              {activity.completed && completedLabel && (
                <Badge
                  aria-hidden="true"
                  className="pointer-events-none absolute end-[6.5rem] top-1/2 hidden -translate-y-1/2 @min-[40rem]:inline-flex"
                  variant="outline"
                >
                  {completedLabel}
                </Badge>
              )}
            </>
          ) : (
            <ScheduleActivity
              activity={activity}
              completedLabel={completedLabel}
              onOpen={onOpen}
              onToggleComplete={onToggleComplete}
            />
          )}
        </li>
      ))}
    </ol>
  );
}

export function FitnessAgendaSection({
  activities,
  completedLabel = "Done",
  description = "Your activities for today.",
  eyebrow = "Private · owner only",
  focusedActivityId,
  layout = "daily-schedule",
  markCompleteLabel = "Mark complete",
  onOpen,
  onToggleComplete,
  title,
  workoutLabel = "Workout",
}: FitnessAgendaSectionProps) {
  const headingId = useId();
  const focused =
    layout === "workout-focus" ? activities.find(({ id }) => id === focusedActivityId) : undefined;
  const remaining = focused ? activities.filter(({ id }) => id !== focused.id) : activities;

  return (
    <div className="@container min-w-0 bg-background text-foreground">
      <SectionFrame
        className="mx-auto w-full max-w-[90rem] gap-6 px-5 py-8 @min-[64rem]:gap-8 @min-[64rem]:px-16 @min-[64rem]:py-12"
        context="composed"
        heading={
          <SectionHeading
            className="[&_h2]:text-[2.625rem] [&_h2]:leading-[1.15]"
            description={description}
            eyebrow={eyebrow}
            id={headingId}
            level={2}
            title={title}
          />
        }
        layout={layout}
        sectionType="fitness-agenda"
      >
        <div
          className={cn(
            "grid min-w-0 items-start gap-md",
            focused &&
              remaining.length > 0 &&
              "@min-[56rem]:grid-cols-[minmax(0,21fr)_minmax(0,19fr)] @min-[56rem]:gap-xl",
          )}
        >
          {focused && (
            <FeaturedWorkout
              activity={focused}
              markCompleteLabel={markCompleteLabel}
              onOpen={onOpen}
              onToggleComplete={onToggleComplete}
              workoutLabel={workoutLabel}
            />
          )}
          <AgendaRows
            activities={remaining}
            completedLabel={completedLabel}
            layout={layout}
            onOpen={onOpen}
            onToggleComplete={onToggleComplete}
          />
        </div>
      </SectionFrame>
    </div>
  );
}
