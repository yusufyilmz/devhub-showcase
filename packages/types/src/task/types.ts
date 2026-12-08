import type { z } from "zod";

import type { taskSchema } from "./schema";

export type Task = z.infer<typeof taskSchema>;
export type TaskKind = Task["kind"];
export type TaskDetails = Task["details"];
