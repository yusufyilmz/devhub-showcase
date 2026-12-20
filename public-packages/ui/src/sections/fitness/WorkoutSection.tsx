"use client";
import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { Badge } from "../../feedback/badge";
import { StatusIndicator } from "../../feedback/status-indicator";
import { Label } from "../../forms/label";
import { Textarea } from "../../forms/textarea";
import {
  type Completion,
  editable,
  FitnessCheck,
  FitnessFrame,
  type FitnessPanel,
} from "./FitnessFrame";
import { SetDetail, type SetInputs, SetLogRow, type SetLogRowProps } from "./SetDetail";

type Action = { label: string; invoke: () => void };
type Plan = {
  layout: "exercise-plan";
  exercises: readonly {
    id: string;
    title: string;
    sets: string;
    detail?: string;
    completed?: Completion;
    status?: string;
  }[];
  onToggleExercise?: (id: string, completed: boolean) => void;
  notes?: {
    title: string;
    value: string;
    placeholder?: string;
    onChange?: (value: string) => void;
  };
  startLabel: string;
  onStart?: () => void;
  back?: Action;
};
type Logger = {
  layout: "set-logger";
  exercise: string;
  setLabel: string;
  caption?: string;
  context?: string;
  history?: { title: string; sets: readonly (SetLogRowProps & { id: string })[] };
  action?: Action & { disabled?: boolean };
} & (
  | { phase: "working-set" | "last-set"; inputs: SetInputs }
  | { phase: "rest"; restRemaining: string }
  | { phase: "logged" }
);
type Session = FitnessPanel & { progress?: string; status?: string };
export type WorkoutSectionProps = Session & (Plan | Logger);

export function WorkoutSection(props: WorkoutSectionProps) {
  return (
    <FitnessFrame empty={props.layout === "exercise-plan" && !props.exercises.length} panel={props}>
      {props.layout === "exercise-plan" ? <Overview {...props} /> : <SetLogger {...props} />}
    </FitnessFrame>
  );
}

function WorkoutProgress({ progress, status }: Session) {
  if (!progress && !status) return null;
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-xs text-sm">
      {progress && <p className="text-muted-foreground">{progress}</p>}
      {status && (
        <StatusIndicator className="ms-auto" color="gray" label={status} mode="semantic" />
      )}
    </div>
  );
}

function Overview(props: Session & Plan) {
  const { exercises, onToggleExercise, notes, onStart, startLabel, back } = props;
  const change = editable(props) ? notes?.onChange : undefined;
  return (
    <div className="grid min-w-0 items-start gap-md @min-[46rem]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <Card className="min-w-0" type="outline">
        <WorkoutProgress {...props} />
        <ol className="divide-y divide-border border-t border-border">
          {exercises.map((item) => (
            <li className="flex min-h-11 items-center gap-sm py-sm" key={item.id}>
              <FitnessCheck
                change={onToggleExercise}
                checked={item.completed}
                host={props}
                id={item.id}
                label={item.title}
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.sets}</p>
                {item.detail && <p className="text-sm text-muted-foreground">{item.detail}</p>}
              </div>
              {item.status && <Badge variant="secondary">{item.status}</Badge>}
            </li>
          ))}
        </ol>
      </Card>
      <Card className="min-w-0" type="outline">
        {notes && (
          <Label className="grid min-w-0 gap-xs font-semibold" unstyled>
            {notes.title}
            <Textarea
              disabled={!change}
              onChange={(event) => change?.(event.target.value)}
              placeholder={notes.placeholder}
              value={notes.value}
            />
          </Label>
        )}
        <Button disabled={!editable(props) || !onStart} onClick={onStart} type="button">
          {startLabel}
        </Button>
        {back && (
          <Button disabled={props.pending} onClick={back.invoke} type="button" variant="outline">
            {back.label}
          </Button>
        )}
      </Card>
    </div>
  );
}

function valid({ reps, load, onChange }: SetInputs) {
  return (
    !!onChange &&
    reps.trim() !== "" &&
    load.trim() !== "" &&
    Number.isSafeInteger(Number(reps)) &&
    Number(reps) >= 0 &&
    Number.isFinite(Number(load)) &&
    Number(load) >= 0
  );
}

function SetLogger(props: Session & Logger) {
  const { phase, exercise, history, action } = props;
  const inputs = "inputs" in props ? props.inputs : undefined;
  const entry = phase === "working-set" || phase === "last-set";
  const enabled = editable(props) && (!entry || (!!inputs && valid(inputs)));
  return (
    <div className="grid min-w-0 gap-md" data-phase={phase}>
      <WorkoutProgress {...props} />
      <div className="grid min-w-0 items-start gap-md @min-[46rem]:grid-cols-2">
        <div className="grid min-w-0 gap-sm">
          <h3 className="text-lg font-semibold">{props.setLabel}</h3>
          <SetDetail
            access={props.access}
            context={props.context ?? (phase === "rest" ? exercise : undefined)}
            detail={props.caption}
            inputs={inputs}
            mode={entry ? "entry" : phase}
            pending={props.pending}
            value={phase === "rest" ? props.restRemaining : exercise}
          />
          {action && (
            <Button disabled={!enabled || action.disabled} onClick={action.invoke} type="button">
              {action.label}
            </Button>
          )}
        </div>
        {history && (
          <Card className="min-w-0" type="outline">
            <h3 className="text-lg font-semibold">{history.title}</h3>
            {history.sets.length ? (
              <ol className="divide-y divide-border">
                {history.sets.map((row) => (
                  <li key={row.id}>
                    <SetLogRow {...row} />
                  </li>
                ))}
              </ol>
            ) : (
              <p>{props.emptyLabel}</p>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
