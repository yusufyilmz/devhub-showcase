import { z } from "zod";

export const pageForgeDomainClaimSchema = z.object({
  active: z.boolean(),
  challenge: z.uuid(),
  hostname: z.string(),
  verifiedUntil: z.string().nullable(),
});
export type PageForgeDomainClaim = z.output<typeof pageForgeDomainClaimSchema>;
