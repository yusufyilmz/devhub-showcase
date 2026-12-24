import { createTask, defaultDetails, type Task, type Workspace } from "@internal/types";

import { reminderInstant } from "../fitness-notifications/reminders";
import type { Day, Reminder } from "./day-contracts";

const repeatDays = { daily: [0, 1, 2, 3, 4, 5, 6], weekdays: [1, 2, 3, 4, 5], weekends: [0, 6] };
const prefix = "studio-hydration:";
function managed(t: Task) {
  return t.scope === "template" && t.kind === "water" && !t.archived && t.id.startsWith(prefix);
}
export function hydrationReminders(state: Workspace): Reminder[] {
  return state.tasks.filter(managed).map((t) => {
    const schedule = state.schedules.find((s) => s.taskId === t.id);
    const days = schedule?.weekdays.length;
    const recurrence = schedule
      ? days === 5
        ? "weekdays"
        : days === 2
          ? "weekends"
          : "daily"
      : t.notes === "weekends" || t.notes === "weekdays"
        ? t.notes
        : "daily";
    return { enabled: !!schedule, id: t.id, recurrence, time: t.time ?? "09:00", title: t.title };
  });
}

// Manage only the hydration templates created here. Keep imported schedules,
// previous days and completed measurements intact.
export function setHydration(state: Workspace, date: string, rows: Reminder[]) {
  const previous = state.tasks.filter(managed);
  const ids = new Set(previous.map((t) => t.id));
  const requested = new Set(rows.map((r) => r.id));
  if (
    requested.size !== rows.length ||
    rows.some((row) => row.id !== "new" && !ids.has(row.id)) ||
    previous.some((t) => !requested.has(t.id))
  )
    return false;
  const weekday = new Date(`${date}T12:00Z`).getUTCDay();
  state.schedules = state.schedules.filter((s) => !ids.has(s.taskId));
  for (const row of rows) {
    const id = row.id === "new" ? prefix + crypto.randomUUID() : row.id;
    const template =
      previous.find((t) => t.id === id) ??
      createTask({ details: defaultDetails("water"), id, kind: "water", title: row.title });
    if (row.id === "new") state.tasks.push(template);
    // Inactive templates have no schedule. Retain the selected repeat option
    // in the private draft only and never include it in a scheduled item.
    Object.assign(template, {
      notes: row.enabled ? "" : row.recurrence,
      time: row.time,
      title: row.title,
    });
    const weekdays = repeatDays[row.recurrence];
    if (row.enabled) state.schedules.push({ id, taskId: id, time: row.time, weekdays });
    if (!setToday(state, template, date, row.enabled && weekdays.includes(weekday))) return false;
  }
  return true;
}

function setToday(state: Workspace, template: Task, date: string, scheduled: boolean) {
  const { id } = template;
  const copyId = `day:${date}:${id}`;
  const today = state.tasks.find((t) => t.id === copyId);
  if (today && (today.sourceTaskId !== id || today.date !== date || today.scope !== "scheduled"))
    return false;
  if (today?.status === "done" || today?.status === "skipped") return true;
  if (today) state.tasks = state.tasks.filter((t) => t !== today);
  if (scheduled)
    state.tasks.push({
      ...template,
      date,
      id: copyId,
      parentId: `day:${date}`,
      scope: "scheduled",
      sourceTaskId: id,
    });
  return true;
}

export function dayNotices(state: Workspace, date: string, now: number): Day["notices"] {
  if (!state.settings.reminders) return [];
  return state.tasks
    .flatMap((t) => {
      if (
        t.archived ||
        t.scope !== "scheduled" ||
        t.date !== date ||
        !t.time ||
        t.status !== "pending" ||
        !["water", "meal", "workout", "supplement"].includes(t.kind)
      )
        return [];
      const instant = reminderInstant(date, t.time, state.settings.timezone);
      if (instant === null || instant - state.settings.leadMinutes * 60000 > now) return [];
      return [{ id: t.id, time: t.time, title: t.title }];
    })
    .sort((a, b) => b.time.localeCompare(a.time));
}
