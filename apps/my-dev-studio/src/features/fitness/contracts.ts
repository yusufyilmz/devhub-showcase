import { z } from "zod";

import { fitnessChange } from "@internal/lib/services/fitness";

export const updateDay = z.strictObject({
  change: fitnessChange,
  date: z.iso.date(),
  revision: z.number().int().nonnegative(),
});
