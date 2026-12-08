import type { z } from "zod";

import type { taskDraftSchema } from "./schema";

export interface CalendarItem {
  completed?: boolean;
  date: string;
  description?: string;
  href?: string;
  id: string;
  source: "studio" | "google-calendar" | "google-tasks" | "fitness";
  sourceLabel?: string;
  time?: string;
  title: string;
  type: "event" | "task";
}

export type TaskDraft = z.infer<typeof taskDraftSchema>;
