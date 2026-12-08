import type { z } from "zod";

import type { profileSchema } from "./schema";

export type EditableProfile = z.infer<typeof profileSchema>;
