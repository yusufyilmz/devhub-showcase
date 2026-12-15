import { z } from "zod";

import { pageForgeIdSchema, pageForgeSettingsSchema } from "./schema";

export const pageForgeReviewSchema = z.object({
  active: pageForgeIdSchema.nullable(),
  collections: z
    .array(z.object({ published: z.number(), slug: z.string(), title: z.string() }))
    .default([]),
  handle: z.string().nullable(),
  history: z.array(z.object({ createdAt: z.string(), id: pageForgeIdSchema, number: z.number() })),
  pages: z.array(
    z.object({
      builderRevision: z.number().nullable().optional(),
      id: pageForgeIdSchema,
      revision: z.number(),
      slug: z.string(),
      stale: z.boolean().optional(),
      title: z.string(),
      visible: z.boolean(),
    }),
  ),
  samples: z.array(z.string()),
  settings: pageForgeSettingsSchema,
  token: z.string().regex(/^[a-f0-9]{32}$/),
  unapprovedImages: z.number().int().nonnegative(),
});
export type PageForgeReview = z.output<typeof pageForgeReviewSchema>;

export const pageForgeAssetsSchema = z.array(
  z.object({
    bytes: z.number(),
    id: pageForgeIdSchema,
    label: z.string(),
    status: z.enum(["pending", "approved", "revoked"]),
  }),
);
export type PageForgeAsset = z.output<typeof pageForgeAssetsSchema>[number];
