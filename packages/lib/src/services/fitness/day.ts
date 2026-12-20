import { createTask, defaultDetails, type Task, type Workspace } from "@internal/types";
import { dateKey } from "@internal/utils/date";

import { ScheduleService } from "../schedule/scheduling";
import { TaskService } from "../task";
import { RevisionConflictError, type WorkspaceSnapshot } from "../workspace";
import type { Activity, Day, FitnessChange } from "./day-contracts";
import { dayNotices, hydrationReminders, setHydration } from "./day-reminders";

export class InvalidDayChange extends Error {}
const tasks = new TaskService();
const schedule = new ScheduleService(tasks);

function isFinished(rows: Task[], task: Task) {
  const { done, skipped, total } = tasks.progress(rows, task.id);
  return done > 0 && done + (task.kind === "workout" ? skipped : 0) === total;
}

function activities(state: Workspace, date: string) {
  const rows = state.tasks.filter((t) => t.scope === "scheduled" && t.date === date && !t.archived);
  const byId = new Map(rows.map((t) => [t.id, t]));
  const result: Activity[] = [];
  for (const t of rows) {
    if (t.kind !== "meal" && t.kind !== "workout") continue;
    if (t.parentId && byId.get(t.parentId)?.kind === "meal") continue;
    const tree = tasks.descendants(rows, t.id);
    const children = tasks.children(rows, t.id);
    result.push({
      completed: isFinished(rows, t),
      id: t.id,
      items:
        t.kind === "meal"
          ? (children.length ? children : [t]).map((item) => ({
              checked: tasks.status(rows, item.id) === "done",
              id: item.id,
              title: item.title,
            }))
          : [],
      kind: t.kind,
      sets:
        t.kind === "workout"
          ? tree.flatMap((set) => {
              if (set.kind !== "set" || set.details.type !== "set" || set.status === "skipped")
                return [];
              return [
                {
                  done: set.status === "done",
                  exercise: byId.get(set.parentId ?? "")?.title ?? t.title,
                  id: set.id,
                  kg: set.details.weightKg,
                  reps: set.details.actualReps,
                  target: set.details.targetReps,
                },
              ];
            })
          : [],
      time: t.time ?? "",
      title: t.title,
    });
  }
  return result.sort((a, b) => (a.time || "24:00").localeCompare(b.time || "24:00"));
}

export function fitnessDay(snapshot: WorkspaceSnapshot, now = new Date()): Day {
  const date = dateKey(snapshot.state.settings.timezone, now);
  const state = schedule.ensureDay(snapshot.state, date);
  return {
    activities: activities(state, date),
    date,
    enabled: state.settings.reminders,
    notices: dayNotices(state, date, now.getTime()),
    reminders: hydrationReminders(state),
    revision: snapshot.revision,
    timezone: state.settings.timezone,
  };
}

function addActivity(
  state: Workspace,
  date: string,
  change: Extract<FitnessChange, { action: "meal" | "workout" }>,
) {
  function add(kind: Task["kind"], title: string, parentId: string, position: number) {
    const task = createTask({
      date,
      details: defaultDetails(kind),
      id: crypto.randomUUID(),
      kind,
      parentId,
      position,
      scope: "scheduled",
      title,
    });
    state.tasks.push(task);
    return task;
  }
  const parent = add(change.action, change.title, `day:${date}`, state.tasks.length);
  parent.time = change.time;
  if (change.action === "meal") {
    change.items.forEach((name, index) => add("meal", name, parent.id, index));
    tasks.markWeeklyPlansStale(state);
  } else {
    const exercise = add("exercise", change.title, parent.id, 0);
    for (let i = 0; i < change.sets; i++) {
      const set = add("set", String(i + 1), exercise.id, i);
      set.details = { actualReps: null, targetReps: change.reps, type: "set", weightKg: null };
    }
  }
  return state;
}

function record(
  state: Workspace,
  date: string,
  change: Extract<FitnessChange, { action: "complete" | "log" }>,
) {
  const activity = activities(state, date).find((a) =>
    change.action === "log"
      ? a.sets.some((s) => s.id === change.id && !s.done)
      : a.id === change.id || a.items.some((i) => i.id === change.id),
  );
  if (!activity) throw new InvalidDayChange();
  if (change.action === "complete" && change.done && activity.sets.some((s) => !s.done))
    throw new InvalidDayChange();
  const next =
    change.action === "log"
      ? tasks.logSet(state, change.id, change.reps, change.kg)
      : tasks.complete(state, change.id, change.done ? "done" : "pending", {
          preserveSkippedSets: true,
        });
  const root = next.tasks.find((t) => t.id === activity.id);
  if (root) root.status = isFinished(next.tasks, root) ? "done" : "pending";
  return next;
}

export function changeFitnessDay(
  snapshot: WorkspaceSnapshot,
  input: { date: string; revision: number; change: FitnessChange },
  now = new Date(),
) {
  const { date, revision, change } = input;
  if (date !== dateKey(snapshot.state.settings.timezone, now) || revision !== snapshot.revision)
    throw new RevisionConflictError();
  const state = schedule.ensureDay(structuredClone(snapshot.state), date);
  switch (change.action) {
    case "workout":
    case "meal":
      return addActivity(state, date, change);
    case "reminders":
      if (!setHydration(state, date, change.reminders)) throw new InvalidDayChange();
      state.settings.reminders = change.enabled;
      return state;
    case "log":
    case "complete":
      return record(state, date, change);
  }
}
