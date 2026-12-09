"use client";

import { useId } from "react";

import { cn } from "cn";
import { Activity, Dumbbell, Moon, Utensils } from "lucide-react";

import { Button } from "../../../actions/button";
import { Card } from "../../../cards";
import { SectionHeading } from "../../../typography";
import { SectionFrame } from "../../section/section-frame";

const activityIcons = { cardio: Activity, meals: Utensils, rest: Moon, strength: Dumbbell };

interface FitnessWeekDay {
  id: string;
  label: string;
  meals?: string;
  mealsNote?: string;
  today?: boolean;
  training: string;
  trainingCompleted?: boolean;
  trainingKind?: "strength" | "cardio" | "rest";
  trainingNote?: string;
}

export interface FitnessWeekSectionProps {
  days: readonly FitnessWeekDay[];
  description?: string;
  eyebrow?: string;
  layout?: "week-overview" | "training-and-meals";
  mealsHeading?: string;
  onOpenToday?: () => void;
  openTodayLabel?: string;
  title: string;
  trainingHeading?: string;
}

function WeekActivity({
  kind,
  title,
  note,
  completed,
  inset,
}: {
  kind: keyof typeof activityIcons;
  title: string;
  note?: string;
  completed?: boolean;
  inset?: boolean;
}) {
  const Icon = activityIcons[kind];
  return (
    <div
      className={cn(
        "grid min-w-0 content-start gap-[3px]",
        inset && "rounded-md bg-background p-[9px]",
      )}
    >
      <p
        className={cn(
          "m-0 flex min-w-0 items-center gap-[7px] text-[0.9375rem] leading-snug font-medium wrap-anywhere @min-[64rem]:text-base",
          completed && "text-muted-foreground",
        )}
      >
        <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
        <span className="min-w-0">{title}</span>
      </p>
      {note && (
        <p className="m-0 text-[0.8125rem] leading-snug text-muted-foreground wrap-anywhere">
          {note}
        </p>
      )}
    </div>
  );
}

function WeekOverview({ days }: { days: readonly FitnessWeekDay[] }) {
  return (
    <ol
      className="m-0 grid min-w-0 list-none gap-2.5 p-0 @min-[48rem]:grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] @min-[48rem]:gap-md"
      data-slot="fitness-week-days"
    >
      {days.map((day) => (
        <li className="min-w-0" key={day.id}>
          <Card
            className="grid h-full min-w-0 content-start gap-2.5 rounded-[0.625rem] px-3 py-3.5 @min-[48rem]:min-h-[12.25rem]"
            interaction="static"
            layout="plain"
            variant={day.today ? "subtle" : "default"}
          >
            <h3
              aria-current={day.today ? "date" : undefined}
              className="m-0 text-[1.1875rem] leading-tight font-semibold wrap-anywhere aria-[current=date]:text-primary"
            >
              {day.label}
            </h3>
            <WeekActivity
              completed={day.trainingCompleted}
              inset
              kind={day.trainingKind ?? "cardio"}
              note={day.trainingNote}
              title={day.training}
            />
            {day.meals && (
              <WeekActivity inset kind="meals" note={day.mealsNote} title={day.meals} />
            )}
          </Card>
        </li>
      ))}
    </ol>
  );
}

function TrainingAndMeals({
  days,
  trainingHeading,
  mealsHeading,
}: {
  days: readonly FitnessWeekDay[];
  trainingHeading: string;
  mealsHeading: string;
}) {
  const groupId = useId();
  const trainingId = `${groupId}-training`;
  const mealsId = `${groupId}-meals`;
  const mealDays = days.filter((day): day is FitnessWeekDay & { meals: string } =>
    Boolean(day.meals),
  );
  const laneClassName =
    "grid min-w-0 content-start gap-2 rounded-[0.875rem] p-[1.125rem] @min-[64rem]:px-7 @min-[64rem]:py-[1.625rem]";
  const headingClassName =
    "m-0 flex min-w-0 items-center gap-2.5 text-2xl leading-tight font-semibold wrap-anywhere @min-[64rem]:text-3xl";
  return (
    <div
      className="grid min-w-0 items-start gap-2.5 @min-[48rem]:grid-cols-2 @min-[48rem]:gap-md"
      data-slot="fitness-week-lanes"
    >
      <Card asChild className={laneClassName} interaction="static" layout="plain" variant="default">
        <section aria-labelledby={trainingId}>
          <h3 className={headingClassName} id={trainingId}>
            <Dumbbell aria-hidden="true" className="size-5 shrink-0 text-primary" />
            {trainingHeading}
          </h3>
          <ol className="m-0 list-none p-0">
            {days.map((day) => (
              <li
                className="grid min-w-0 grid-cols-[2.8125rem_minmax(0,1fr)] items-start gap-3 border-t border-border py-3 @min-[64rem]:grid-cols-[3.875rem_minmax(0,1fr)]"
                key={day.id}
              >
                <span
                  aria-current={day.today ? "date" : undefined}
                  className="font-semibold wrap-anywhere aria-[current=date]:text-primary"
                >
                  {day.label}
                </span>
                <WeekActivity
                  completed={day.trainingCompleted}
                  kind={day.trainingKind ?? "cardio"}
                  note={day.trainingNote}
                  title={day.training}
                />
              </li>
            ))}
          </ol>
        </section>
      </Card>
      <Card asChild className={laneClassName} interaction="static" layout="plain" variant="subtle">
        <section aria-labelledby={mealsId}>
          <h3 className={headingClassName} id={mealsId}>
            <Utensils aria-hidden="true" className="size-5 shrink-0 text-primary" />
            {mealsHeading}
          </h3>
          <ol className="m-0 list-none space-y-sm p-0">
            {mealDays.map((day) => (
              <li className="grid min-w-0 gap-[3px]" key={day.id}>
                <span
                  aria-current={day.today ? "date" : undefined}
                  className="font-semibold wrap-anywhere aria-[current=date]:text-primary"
                >
                  {day.label}
                </span>
                <WeekActivity kind="meals" note={day.mealsNote} title={day.meals} />
              </li>
            ))}
          </ol>
        </section>
      </Card>
    </div>
  );
}

export function FitnessWeekSection({
  title,
  description,
  eyebrow = "Private · owner only",
  layout = "week-overview",
  days,
  mealsHeading = "Meals",
  openTodayLabel = "Open today",
  onOpenToday,
  trainingHeading = "Training & recovery",
}: FitnessWeekSectionProps) {
  const headingId = useId();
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
        sectionType="fitness-week"
      >
        <div className="grid min-w-0 gap-md">
          {layout === "training-and-meals" ? (
            <TrainingAndMeals
              days={days}
              mealsHeading={mealsHeading}
              trainingHeading={trainingHeading}
            />
          ) : (
            <WeekOverview days={days} />
          )}
          {onOpenToday && (
            <Button className="justify-self-start" onClick={onOpenToday} type="button">
              {openTodayLabel}
            </Button>
          )}
        </div>
      </SectionFrame>
    </div>
  );
}
