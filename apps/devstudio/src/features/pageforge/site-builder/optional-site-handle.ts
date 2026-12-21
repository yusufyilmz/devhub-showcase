import { z } from "zod";

import { pageForgeHandleSchema } from "@internal/types";

/** An omitted address leaves the draft private. Validate every explicit claim as usual. */
export const optionalSiteHandle = z.preprocess(
  (value) => (value === null || (typeof value === "string" && !value.trim()) ? undefined : value),
  pageForgeHandleSchema.optional(),
);
