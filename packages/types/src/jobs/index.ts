import { z } from "zod";

export const applicationDraft = z.object({
  answers: z.array(z.object({ answer: z.string().max(500), question: z.string().max(180) })).max(4),
  coverLetter: z.string().min(1).max(2800),
  summary: z.string().min(1).max(650),
});
