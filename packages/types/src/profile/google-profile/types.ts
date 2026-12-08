import type { z } from "zod";

import type { googleImportFields, googleProfileReviewSchema } from "./schema";

export type GoogleImportField = (typeof googleImportFields)[number];
export type GoogleProfileReview = z.infer<typeof googleProfileReviewSchema>;
