"use client";
import type { ReactNode } from "react";

import { cn } from "cn";

import { Badge } from "@mydevstudio/ui/badge";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Label } from "@mydevstudio/ui/label";

import { type Completion, FitnessCheck, FitnessFrame, type FitnessPanel } from "./FitnessFrame";

type Activity = {
  id: string;
  time: string;
  title: string;
  description?: string;
  completed?: Completion;
  icon?: ReactNode;
  layout?: "wide" | "compact";
};
export interface FitnessAgendaSectionProps extends FitnessPanel {
  activities: readonly Activity[];
  completedLabel: string;
  focusedActivityId?: string;
  layout?: "daily-schedule" | "workout-focus";
  markCompleteLabel: string;
  onOpen?: (id: string) => void;
  onToggleComplete?: (id: string, completed: boolean) => void;
  workoutLabel: string;
}

export function FitnessAgendaSection(props: FitnessAgendaSectionProps) {
  const { activities, focusedActivityId, layout, onOpen, onToggleComplete } = props;
  const focus =
    layout === "workout-focus"
      ? activities.find((item) => item.id === focusedActivityId)
      : undefined;
  const rows = focus ? activities.filter((item) => item.id !== focus.id) : activities;

  function title(item: Activity) {
    return onOpen ? (
      <Button
        className={cn(
          "h-auto min-h-11 w-fit max-w-full justify-start p-0 text-start whitespace-normal wrap-anywhere hover:bg-transparent hover:underline",
          item === focus
            ? "text-4xl leading-tight font-semibold tracking-tight @min-[56rem]:text-5xl"
            : "text-base font-medium @min-[40rem]:text-lg",
        )}
        disabled={props.pending}
        onClick={() => onOpen(item.id)}
        type="button"
        variant="ghost"
      >
        {item.title}
      </Button>
    ) : (
      item.title
    );
  }
  return (
    <FitnessFrame empty={!activities.length} panel={props}>
      <div
        className={cn(
          "grid min-w-0 items-start gap-lg",
          focus && rows.length > 0 && "@min-[56rem]:grid-cols-[minmax(0,21fr)_minmax(0,19fr)]",
        )}
      >
        {focus && (
          <Card className="min-w-0 @min-[56rem]:p-xl">
            <div className="flex flex-wrap items-center justify-between gap-xs">
              <p className="flex items-center gap-sm font-mono text-xs font-medium tracking-widest text-primary uppercase">
                {focus.icon && <span aria-hidden="true">{focus.icon}</span>}
                {props.workoutLabel}
              </p>
              <p className="text-sm text-muted-foreground tabular-nums">{focus.time}</p>
            </div>
            <div className="grid min-w-0 gap-xs">
              <h3 className="text-4xl leading-tight font-semibold tracking-tight @min-[56rem]:text-5xl">
                {title(focus)}
              </h3>
              {focus.description && <p className="text-muted-foreground">{focus.description}</p>}
            </div>
            <Label className="flex min-h-11 w-fit items-center gap-sm text-sm font-medium" unstyled>
              <FitnessCheck
                change={onToggleComplete}
                checked={focus.completed}
                host={props}
                id={focus.id}
                label={props.markCompleteLabel}
              />
              {props.markCompleteLabel}
            </Label>
          </Card>
        )}
        {rows.length > 0 && (
          <ol className="min-w-0 divide-y divide-border border-t border-border">
            {rows.map((item) => (
              <li
                className="flex min-h-16 min-w-0 items-center gap-sm py-sm @min-[40rem]:gap-md"
                key={item.id}
              >
                <FitnessCheck
                  change={onToggleComplete}
                  checked={item.completed}
                  host={props}
                  id={item.id}
                  label={item.title}
                />
                {item.icon && item.layout !== "compact" && (
                  <span
                    aria-hidden="true"
                    className="hidden shrink-0 text-primary @min-[40rem]:block"
                  >
                    {item.icon}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <h3
                    className={cn(
                      "font-medium @min-[40rem]:text-lg",
                      item.completed === true && "text-muted-foreground line-through",
                    )}
                  >
                    {title(item)}
                  </h3>
                  {item.description && (
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  )}
                </div>
                {item.completed === true && item.layout !== "compact" && (
                  <Badge className="hidden @min-[40rem]:inline-flex" variant="secondary">
                    {props.completedLabel}
                  </Badge>
                )}
                <span className="shrink-0 font-semibold text-primary tabular-nums">
                  {item.time}
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </FitnessFrame>
  );
}
