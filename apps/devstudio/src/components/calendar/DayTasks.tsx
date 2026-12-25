"use client";

import type { z } from "zod";

import { useMessages } from "@internal/config/i18n/react";
import type { taskMutation } from "@internal/lib/services/studio-calendar";
import { DailyTasks } from "@mystudio/ui/sections/planning";

import type { StudioTask } from "../../types/calendar/contracts";

type Change = Exclude<z.infer<typeof taskMutation>, { action: "delete" }>;

function rowKey(task: StudioTask) {
  return `${task.id}:${task.revision}`;
}

export function DayTasks({
  date,
  tasks,
  mutate,
}: {
  date: string;
  tasks: readonly StudioTask[];
  mutate: (change: Change) => Promise<boolean>;
}) {
  const { inlineTasks: labels, taskForm } = useMessages().calendar;
  const rows = tasks.filter((t) => t.date === date && t.source === "studio");
  async function update(id: string | undefined, patch: { title?: string; completed?: boolean }) {
    const task = rows.find((t) => rowKey(t) === id);
    if (id && !task) throw new Error("Missing task");
    const draft = {
      completed: patch.completed ?? task?.completed ?? false,
      date,
      description: task?.description ?? "",
      time: task?.time ?? null,
      title: patch.title ?? task?.title ?? "",
    };
    const ok = await mutate(
      task
        ? { action: "update", draft, id: task.id, revision: task.revision }
        : { action: "create", draft },
    );
    if (!ok) throw new Error("Task was not saved");
  }
  return (
    <DailyTasks
      items={rows.map((t) => ({
        completed: !!t.completed,
        id: rowKey(t),
        time: t.time ?? undefined,
        title: t.title,
      }))}
      key={date}
      labels={{
        add: labels.quick,
        cancel: taskForm.cancel,
        complete: (title) => labels.complete.replace("{title}", () => title),
        edit: (title) => labels.edit.replace("{title}", () => title),
        save: taskForm.saveChanges,
        saveFailed: labels.retry,
        titleField: labels.field,
      }}
      onSave={(title, id) => update(id, { title })}
      onToggle={(id, completed) => update(id, { completed })}
      title={labels.title}
    />
  );
}
