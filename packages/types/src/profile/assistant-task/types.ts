import type { z } from "zod";

import type { assistantTaskSchema } from "./schema";

export type AssistantTaskOptions = z.infer<typeof assistantTaskSchema>;
