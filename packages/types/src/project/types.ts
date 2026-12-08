import type { z } from "zod";

import type { addProjectSchema, updateProjectSchema } from "./schema";

export type AddProjectInput = z.infer<typeof addProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
