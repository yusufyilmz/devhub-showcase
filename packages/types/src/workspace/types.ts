import type { z } from "zod";

import type { scheduleSchema, workspaceSchema } from "./schema";

export type Workspace = z.infer<typeof workspaceSchema>;
export type TaskSchedule = z.infer<typeof scheduleSchema>;
