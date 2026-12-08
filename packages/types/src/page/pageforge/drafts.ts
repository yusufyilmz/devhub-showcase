import { z } from "zod";

import type { PageForgePageContent } from "./types";

export type PageForgePageScope = { siteId: string; pageId: string };
export type PageForgeDraft = PageForgePageContent & { revision: number; slug: string };

const usageCount = z.object({
  limit: z.number().int().positive(),
  used: z.number().int().nonnegative(),
});
export const pageForgeUsageSchema = z.object({
  images: usageCount,
  pages: usageCount,
  plan: z.enum(["free", "pro"]),
  sites: usageCount,
  storage: usageCount,
});
export type PageForgeUsage = z.output<typeof pageForgeUsageSchema>;
