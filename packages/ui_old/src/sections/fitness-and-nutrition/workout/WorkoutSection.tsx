"use client";

import { Button } from "../../../actions/button";
import { Card } from "../../../cards";
import { Checkbox } from "../../../forms/checkbox/checkbox";
import { Label } from "../../../forms/label";
import { Textarea } from "../../../forms/textarea";
import { SectionContentFrame } from "../../section/section-content-frame";
import { SetDetail, type SetInputs } from "./SetDetail";
import { SetLogRow } from "./SetLogRow";

type WorkoutAction = { label: string; invoke: () => void };
type Exercise = {
  id: string;
  title: string;
  sets: string;
  detail?: string;
  completed?: boolean;
  status?: string;
};

type WorkoutPlan = {
  layout: "exercise-plan";
  exercises: readonly Exercise[];
  progress?: string;
  status?: string;
  onToggleExercise?: (id: string, completed: boolean) => void;
  notes?: { title: string; placeholder?: string; value: string; onChange: (value: string) => void };
  startLabel: string;
  onStart?: () => void;
  back?: WorkoutAction;
};

type SetLogger = {
  layout: "set-logger";
  phase: "working-set" | "rest" | "last-set" | "logged";
  exercise: string;
  setLabel: string;
  status: string;
  progress?: string;
  caption?: string;
  context?: string;
  restRemaining?: string;
  inputs?: SetInputs;
  history?: {
    title: string;
    sets: readonly { id: string; label: string; detail: string; state: string }[];
  };
  action?: WorkoutAction;
};

export type WorkoutSectionProps = (WorkoutPlan | SetLogger) & {
  title: string;
  description?: string;
  eyebrow?: string;
};

export function WorkoutSection(props: WorkoutSectionProps) {
  return (
    <SectionContentFrame
      description={props.description}
      eyebrow={props.eyebrow}
      layout={props.layout}
      sectionType="workout"
      title={props.title}
    >
      {props.layout === "exercise-plan" ? (
        <WorkoutPlanContent {...props} />
      ) : (
        <SetLoggerContent {...props} />
      )}
    </SectionContentFrame>
  );
}

const panelClassName = "grid min-w-0 content-start gap-sm p-md wrap-anywhere";

function WorkoutPlanContent({
  exercises,
  progress,
  status,
  onToggleExercise,
  notes,
  startLabel,
  onStart,
  back,
}: WorkoutPlan) {
  return (
    <div className="grid items-start gap-md @min-[46rem]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <Card className={panelClassName} interaction="static" layout="plain" variant="outline">
        <WorkoutProgress progress={progress} status={status} />
        <ol className="m-0 list-none divide-y divide-border border-t border-border p-0">
          {exercises.map((exercise) => (
            <li className="flex items-center gap-sm py-xs" key={exercise.id}>
              {onToggleExercise && (
                <Checkbox
                  aria-label={exercise.title}
                  checked={exercise.completed ?? false}
                  onCheckedChange={(checked) => onToggleExercise(exercise.id, checked === true)}
                />
              )}
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{exercise.title}</h3>
                <p className="text-sm text-muted-foreground">{exercise.sets}</p>
                {exercise.detail && (
                  <p className="text-sm text-muted-foreground">{exercise.detail}</p>
                )}
              </div>
              {exercise.status && (
                <p className="text-xs text-muted-foreground">{exercise.status}</p>
              )}
            </li>
          ))}
        </ol>
      </Card>
      {(notes || onStart || back) && (
        <Card className={panelClassName} interaction="static" layout="plain" variant="outline">
          {notes && (
            <Label className="grid gap-xs font-semibold" unstyled>
              {notes.title}
              <Textarea
                onChange={(event) => notes.onChange(event.target.value)}
                placeholder={notes.placeholder}
                value={notes.value}
              />
            </Label>
          )}
          {onStart && (
            <Button onClick={onStart} type="button">
              {startLabel}
            </Button>
          )}
          {back && (
            <Button onClick={back.invoke} type="button" variant="outline">
              {back.label}
            </Button>
          )}
        </Card>
      )}
    </div>
  );
}

function WorkoutProgress({ progress, status }: { progress?: string; status?: string }) {
  if (!progress && !status) return null;
  return (
    <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-xs text-sm">
      {progress && <p className="text-muted-foreground">{progress}</p>}
      {status && (
        <p className="rounded-sm bg-muted px-xs" role="status">
          {status}
        </p>
      )}
    </div>
  );
}

function SetLoggerContent({
  phase,
  exercise,
  setLabel,
  status,
  progress,
  caption,
  context,
  restRemaining,
  inputs,
  history,
  action,
}: SetLogger) {
  return (
    <div className="grid min-w-0 gap-md" data-phase={phase}>
      <WorkoutProgress progress={progress} status={status} />
      <div className="grid min-w-0 items-start gap-md @min-[46rem]:grid-cols-2">
        <div className="grid min-w-0 gap-xs">
          <h3 className="text-lg font-semibold">{setLabel}</h3>
          <SetDetail
            context={context ?? (phase === "rest" && restRemaining ? exercise : undefined)}
            detail={caption}
            inputs={inputs}
            mode={phase === "rest" || phase === "logged" ? phase : "entry"}
            value={phase === "rest" ? (restRemaining ?? exercise) : exercise}
          />
          {action && (
            <Button onClick={action.invoke} type="button">
              {action.label}
            </Button>
          )}
        </div>
        {history && <SetHistory {...history} />}
      </div>
    </div>
  );
}

function SetHistory({ title, sets }: NonNullable<SetLogger["history"]>) {
  return (
    <Card className={panelClassName} interaction="static" layout="plain" variant="outline">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ol className="m-0 list-none divide-y divide-border p-0">
        {sets.map(({ id, label, detail, state }) => (
          <li key={id}>
            <SetLogRow detail={detail} label={label} state={state} />
          </li>
        ))}
      </ol>
    </Card>
  );
}
