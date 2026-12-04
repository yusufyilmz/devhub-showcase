import { z } from "zod";

import {
  pageForgeIdSchema,
  pageForgeSectionSchema,
  pageForgeSiteSchema,
} from "@shared/lib/schemas/pageforge";

export const pageForgeAssistantTarget = z.strictObject({
  expectedRevision: z.number().int().positive(),
  pageId: pageForgeIdSchema,
  placementId: pageForgeIdSchema,
  siteId: pageForgeIdSchema,
});

const copy = {
  missingFacts: z.array(z.string().max(240)).max(12),
  summary: z.string().max(500),
};
export const pageForgeAssistantProposal = z.discriminatedUnion("kind", [
  z.strictObject({ ...copy, draft: pageForgeSiteSchema, kind: z.literal("site") }),
  z.strictObject({
    ...copy,
    before: pageForgeSectionSchema,
    kind: z.literal("section"),
    section: pageForgeSectionSchema,
    target: pageForgeAssistantTarget,
  }),
]);

export type PageForgeAssistantProposal = z.output<typeof pageForgeAssistantProposal>;
export type PageForgeAssistantTarget = z.output<typeof pageForgeAssistantTarget>;
