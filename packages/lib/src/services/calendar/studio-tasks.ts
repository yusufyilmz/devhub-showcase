import { z } from "zod";

import { type CalendarItem, taskDraftSchema } from "@internal/types";
import type { calendarRangeSchema } from "@internal/types/calendar";
import type { Database } from "@internal/types/supabase";
import { requireConfirmedUser } from "@mystudio/services/auth";

import { createClient } from "../../db/clients/server";

export type StudioTask = CalendarItem & { source: "studio"; type: "task"; revision: number };

const existingTask = { id: z.uuid(), revision: z.number().int().positive().max(2147483646) };

export const taskMutation = z.discriminatedUnion("action", [
  z.strictObject({ action: z.literal("create"), draft: taskDraftSchema }),
  z.strictObject({ action: z.literal("update"), draft: taskDraftSchema, ...existingTask }),
  z.strictObject({ action: z.literal("delete"), ...existingTask }),
]);

type Row = Database["public"]["Tables"]["studio_calendar_tasks"]["Row"];

function calendarTask(row: Row): StudioTask {
  return {
    completed: row.completed,
    date: row.day,
    description: row.description,
    id: row.id,
    revision: row.revision,
    source: "studio",
    time: row.start_time?.slice(0, 5),
    title: row.title,
    type: "task",
  };
}

/** Studio calendar tasks and their changes */
export async function openStudioCalendar(expectedAccountId: string | null) {
  const client = await createClient();
  const user = await requireConfirmedUser(client).catch(() => null);
  if (!user || user.id !== expectedAccountId) return null;
  const accountId = user.id;

  async function loadTasks(range: z.output<typeof calendarRangeSchema>) {
    const { data, error } = await client
      .from("studio_calendar_tasks")
      .select("*")
      .eq("user_id", accountId)
      .gte("day", range.from)
      .lt("day", range.to)
      .order("day")
      .order("id");
    return { issue: storageIssue(error), tasks: (data ?? []).map(calendarTask) };
  }

  async function changeTask(task: z.output<typeof taskMutation>) {
    const { data, error } = await writeTask(task);
    const issue = storageIssue(error);
    return issue ?? (data ? "saved" : "conflict");
  }

  async function writeTask(task: z.output<typeof taskMutation>) {
    const table = client.from("studio_calendar_tasks");

    if (task.action === "delete") {
      return table
        .delete()
        .eq("id", task.id)
        .eq("user_id", accountId)
        .eq("revision", task.revision)
        .select("id")
        .maybeSingle();
    }

    const fields = {
      completed: task.draft.completed,
      day: task.draft.date,
      description: task.draft.description,
      start_time: task.draft.time,
      title: task.draft.title,
    };
    if (task.action === "create") {
      return table
        .insert({ ...fields, user_id: accountId })
        .select("id")
        .single();
    }

    return table
      .update({ ...fields, revision: task.revision + 1 })
      .eq("id", task.id)
      .eq("user_id", accountId)
      .eq("revision", task.revision)
      .select("id")
      .maybeSingle();
  }

  return { accountId, changeTask, loadTasks };
}

function storageIssue(error: { code: string } | null) {
  if (!error) return null;
  return error.code === "42P01" || error.code === "PGRST205" ? "setup" : "storage";
}
