import type { z } from "zod";

import type { cvVariantSchema } from "./schema";

export type CvVariant = z.infer<typeof cvVariantSchema>;
