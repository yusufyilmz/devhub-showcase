import { z } from "zod";

import { pageForgeIdSchema, pageForgeSettingsSchema, pageForgeSlugSchema } from "./schema";

export const pageForgeCollectionKindSchema = z.enum(["post", "product", "property"]);
const title = z.string().trim().min(1).max(120);
const tag = z
  .string()
  .max(32)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const revision = z.number().int().positive();
const collection = z.object({
  kind: pageForgeCollectionKindSchema,
  slug: pageForgeSlugSchema,
  title,
});
const pageIds = z.array(pageForgeIdSchema).max(50);
export const pageForgeCollectionInputSchema = collection.omit({ slug: true }).extend({ pageIds });

const money = z.object({
  amount: z.number().min(0).max(1_000_000_000),
  currency: z.enum(["EUR", "GBP", "USD", "TRY"]),
});
const entryFields = z.object({
  availability: z.enum(["available", "unavailable", "inquiry"]).optional(),
  byline: z.string().trim().max(120).optional(),
  location: z.string().trim().max(120).optional(),
  price: money.optional(),
  summary: z.string().max(400),
  tags: z.array(tag).max(10),
  title,
});

export const pageForgeEntryInputSchema = entryFields.extend({
  body: z.string().max(12_000),
  status: z.enum(["draft", "published", "withdrawn"]),
});

export const pageForgeCollectionDraftsSchema = z.array(
  collection.extend({
    entries: z.array(pageForgeEntryInputSchema.extend({ revision, slug: pageForgeSlugSchema })),
    pageIds,
    revision,
  }),
);

export const pageForgeCollectionProjectionSchema = collection.extend({
  entries: z.array(entryFields.extend({ body: z.string().optional(), slug: pageForgeSlugSchema })),
  page: z.number().int().positive(),
  tags: z.array(tag),
  total: z.number().int().nonnegative(),
});
export const pageForgePublicCollectionSchema = pageForgeCollectionProjectionSchema.extend({
  handle: pageForgeSlugSchema.optional(),
  settings: pageForgeSettingsSchema,
});

export type PageForgeCollectionDraft = z.output<typeof pageForgeCollectionDraftsSchema>[number];
export type PageForgeCollectionProjection = z.output<typeof pageForgeCollectionProjectionSchema>;

// A transfer contains authored fields only. Revisions and ownership start afresh.
const transferredEntry = pageForgeEntryInputSchema
  .extend({
    price: money.strict().optional(),
    slug: pageForgeSlugSchema,
  })
  .strict();
const transferredCollection = collection
  .extend({
    entries: z.array(transferredEntry).max(500),
    pageIds,
  })
  .strict()
  .refine(
    ({ kind, entries, pageIds }) =>
      new Set(pageIds).size === pageIds.length &&
      new Set(entries.map((entry) => entry.slug)).size === entries.length &&
      entries.every((entry) =>
        kind === "post"
          ? !entry.availability && !entry.price && entry.location === undefined
          : !!entry.availability &&
            entry.byline === undefined &&
            (kind === "property" || entry.location === undefined),
      ),
    "Invalid collection fields or duplicate references",
  );

export const pageForgeTransferResourcesSchema = z
  .strictObject({
    assets: z
      .array(
        z.strictObject({
          id: pageForgeIdSchema,
          label: title,
          png: z
            .string()
            .min(60)
            .max(2_796_204)
            .regex(/^iVBORw0KGgo[A-Za-z0-9+/]*={0,2}$/)
            .refine((value) => value.length % 4 === 0),
        }),
      )
      .max(100),
    collections: z.array(transferredCollection).max(12),
  })
  .refine(
    ({ assets, collections }) =>
      new Set(assets.map((asset) => asset.id)).size === assets.length &&
      new Set(collections.map((item) => item.slug)).size === collections.length &&
      collections.reduce((sum, item) => sum + item.entries.length, 0) <= 500,
    "Duplicate resource or too many entries",
  );
export type PageForgeTransferResources = z.output<typeof pageForgeTransferResourcesSchema>;
