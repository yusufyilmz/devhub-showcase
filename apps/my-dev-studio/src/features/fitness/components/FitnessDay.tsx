"use client";

import { type FormEvent, useState } from "react";

import { format } from "@internal/config/i18n";
import { useMessages } from "@internal/config/i18n/react";
import type { Activity, FitnessChange } from "@internal/lib/services/fitness";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";
import {
  FitnessAgendaSection,
  MealSection,
  WorkoutSection,
} from "@mydevstudio/ui/sections/fitness";
import { Textarea } from "@mydevstudio/ui/textarea";

type Save = (change: FitnessChange) => Promise<boolean>;
type Props = {
  activities: Activity[];
  pending: boolean;
  save?: Save;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

function AddActivity({ save, pending }: { save: Save; pending: boolean }) {
  const text = useMessages().fitness.day;
  const [kind, setKind] = useState<Activity["kind"] | null>(null);
  const [invalid, setInvalid] = useState(false);
  if (!kind)
    return (
      <div className="flex flex-wrap gap-sm">
        <Button disabled={pending} onClick={() => setKind("workout")} type="button">
          {text.addWorkout}
        </Button>
        <Button disabled={pending} onClick={() => setKind("meal")} type="button" variant="outline">
          {text.addMeal}
        </Button>
      </div>
    );
  const workout = kind === "workout";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title")).trim();
    const time = String(data.get("time"));
    const items = String(data.get("items") ?? "")
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
    if (items.length > 20 || items.some((item) => item.length > 200)) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    const saved = await save(
      workout
        ? {
            action: "workout",
            reps: Number(data.get("reps")),
            sets: Number(data.get("sets")),
            time,
            title,
          }
        : { action: "meal", items, time, title },
    );
    if (saved) setKind(null);
  }
  return (
    <Card type="outline">
      <form onSubmit={submit}>
        <fieldset className="grid min-w-0 gap-md sm:grid-cols-2" disabled={pending}>
          <legend className="mb-md font-semibold">
            {workout ? text.addWorkout : text.addMeal}
          </legend>
          <Label className="grid min-w-0 gap-xs" unstyled>
            {workout ? text.workoutName : text.mealName}
            <Input maxLength={200} name="title" pattern=".*\S.*" required />
          </Label>
          <Label className="grid min-w-0 gap-xs" unstyled>
            {text.time}
            <Input name="time" required type="time" />
          </Label>
          {workout ? (
            <>
              <Label className="grid min-w-0 gap-xs" unstyled>
                {text.sets}
                <Input defaultValue={3} max={20} min={1} name="sets" required type="number" />
              </Label>
              <Label className="grid min-w-0 gap-xs" unstyled>
                {text.repsPerSet}
                <Input defaultValue={8} max={200} min={1} name="reps" required type="number" />
              </Label>
            </>
          ) : (
            <Label className="grid min-w-0 gap-xs sm:col-span-2" unstyled>
              {text.items}
              <Textarea name="items" rows={3} />
            </Label>
          )}
          {invalid && (
            <p className="text-sm text-destructive sm:col-span-2" role="alert">
              {text.itemLimit}
            </p>
          )}
          <div className="flex flex-wrap gap-sm sm:col-span-2">
            <Button disabled={pending} type="submit">
              {text.save}
            </Button>
            <Button
              disabled={pending}
              onClick={() => {
                setKind(null);
                setInvalid(false);
              }}
              type="button"
              variant="outline"
            >
              {text.cancel}
            </Button>
          </div>
        </fieldset>
      </form>
    </Card>
  );
}

function Workout({
  activity,
  pending,
  save,
}: Pick<Props, "save" | "pending"> & { activity: Activity }) {
  const text = useMessages().fitness.day;
  const { sets, completed } = activity;
  const current = sets.find((set) => !set.done);
  const [values, setValues] = useState({
    load: String(current?.kg ?? 0),
    reps: String(current?.reps ?? current?.target ?? 0),
  });
  const reps = Number(values.reps);
  const kg = Number(values.load);
  const valid =
    values.reps !== "" &&
    values.load !== "" &&
    Number.isInteger(reps) &&
    reps >= 0 &&
    reps <= 200 &&
    kg >= 0 &&
    kg <= 1500;
  const setNumber = (index: number) =>
    format(text.setNumber, { number: index + 1, total: sets.length });
  const panel = {
    access: save ? ("edit" as const) : ("read" as const),
    emptyLabel: text.empty,
    eyebrow: activity.time || text.unscheduled,
    history: sets.length
      ? {
          sets: sets.map((set, index) => ({
            detail: set.done
              ? format(text.result, { kg: set.kg ?? 0, reps: set.reps ?? 0 })
              : format(text.target, { count: set.target }),
            id: set.id,
            label: setNumber(index),
            state: set.done ? text.complete : text.planned,
          })),
          title: text.history,
        }
      : undefined,
    layout: "set-logger" as const,
    pending,
    title: activity.title,
  };
  if (completed || !current) {
    return (
      <WorkoutSection
        {...panel}
        action={
          save
            ? {
                invoke: () => save({ action: "complete", done: !completed, id: activity.id }),
                label: completed ? text.undo : text.finish,
              }
            : undefined
        }
        exercise={completed ? text.complete : activity.title}
        phase="logged"
        setLabel={text.workout}
      />
    );
  }
  return (
    <WorkoutSection
      {...panel}
      action={
        save
          ? {
              disabled: !valid,
              invoke: () => save({ action: "log", id: current.id, kg, reps }),
              label: text.log,
            }
          : undefined
      }
      caption={valid ? format(text.target, { count: current.target }) : text.validation}
      exercise={current.exercise}
      inputs={{
        ...values,
        loadLabel: text.weight,
        onChange: save
          ? (change) => setValues((previous) => ({ ...previous, ...change }))
          : undefined,
        repsLabel: text.reps,
      }}
      phase={sets.filter((set) => !set.done).length === 1 ? "last-set" : "working-set"}
      setLabel={setNumber(sets.indexOf(current))}
    />
  );
}

export function FitnessDay({ activities, pending, save, selectedId, onSelect }: Props) {
  const text = useMessages().fitness.day;
  const activity = activities.find((row) => row.id === selectedId);
  const complete = (id: string, done: boolean) => save?.({ action: "complete", done, id });
  const back = () => onSelect(null);
  if (activity?.kind === "meal") {
    return (
      <MealSection
        access={save ? "edit" : "read"}
        backToToday={{ label: text.back, onClick: back }}
        emptyLabel={text.noItems}
        eyebrow={activity.time || text.unscheduled}
        items={activity.items}
        labels={text}
        logged={activity.completed}
        onItemChange={complete}
        onLoggedChange={(done) => complete(activity.id, done)}
        pending={pending}
        title={activity.title}
      />
    );
  }
  if (activity) {
    const next = activity.sets.find((set) => !set.done);
    return (
      <div className="grid min-w-0 gap-md">
        <Workout activity={activity} key={next?.id ?? activity.id} pending={pending} save={save} />
        <Button
          className="justify-self-start"
          disabled={pending}
          onClick={back}
          type="button"
          variant="outline"
        >
          {text.back}
        </Button>
      </div>
    );
  }
  return (
    <div className="grid min-w-0 gap-md">
      <FitnessAgendaSection
        access={save ? "edit" : "read"}
        activities={activities.map(({ id, title, time, kind, completed }) => ({
          completed,
          description: text[kind],
          id,
          time: time || text.unscheduled,
          title,
        }))}
        completedLabel={text.complete}
        emptyLabel={text.empty}
        markCompleteLabel={text.markComplete}
        onOpen={onSelect}
        onToggleComplete={(id, done) => {
          const row = activities.find((item) => item.id === id);
          if (done && row?.kind === "workout" && row.sets.some((set) => !set.done)) onSelect(id);
          else complete(id, done);
        }}
        pending={pending}
        title={text.agenda}
        workoutLabel={text.workout}
      />
      {save && <AddActivity pending={pending} save={save} />}
    </div>
  );
}
