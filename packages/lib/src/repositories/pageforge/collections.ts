import { z } from "zod";

import { discoveryClient } from "../../db/supabase";
import {
  pageForgeAuthoringSlugSchema,
  pageForgeIdSchema,
  pageForgeSettingsSchema,
  pageForgeSlugSchema,
} from "../../schemas/page/pageforge";
import type { SupabaseDbClient } from "../../types";
import { PageForgePersistenceError } from "./drafts";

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

const drafts = z.array(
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
const publicCollection = pageForgeCollectionProjectionSchema.extend({
  handle: pageForgeSlugSchema.optional(),
  settings: pageForgeSettingsSchema,
});

export type PageForgeCollectionDraft = z.output<typeof drafts>[number];
export type PageForgeCollectionProjection = z.output<typeof pageForgeCollectionProjectionSchema>;
type CollectionInput = z.output<typeof pageForgeCollectionInputSchema>;
type EntryInput = z.output<typeof pageForgeEntryInputSchema>;

export class PageForgeCollectionRepository {
  constructor(private readonly client: SupabaseDbClient) {}

  async list(siteId: string) {
    const { data, error } = await this.client.rpc("pageforge_collection_drafts", {
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return drafts.parse(data);
  }

  async save(siteId: string, slug: string, revision: number, input: CollectionInput) {
    await this.write(siteId, slug, "", revision, pageForgeCollectionInputSchema.parse(input));
  }

  async saveEntry(
    siteId: string,
    slug: string,
    entry: string,
    revision: number,
    input: EntryInput,
  ) {
    await this.write(
      siteId,
      slug,
      pageForgeSlugSchema.parse(entry),
      revision,
      pageForgeEntryInputSchema.parse(input),
    );
  }

  private async write(
    siteId: string,
    slug: string,
    entry: string,
    revision: number,
    input: CollectionInput | EntryInput,
  ) {
    const { error } = await this.client.rpc("pageforge_write_collection", {
      collection_slug: pageForgeAuthoringSlugSchema.parse(slug),
      entry_slug: entry,
      expected_revision: revision,
      input,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
  }
}

export async function readPageForgeCollection(
  handle: string,
  slug: string,
  entry: string | undefined,
  filter: string,
  page: number,
) {
  const client = discoveryClient();
  if (!client) return null;
  const { data, error } = await client.rpc("pageforge_read_collection", {
    collection_slug: slug,
    entry_slug: entry,
    filter_tag: filter,
    page_number: page,
    target_handle: handle,
  });
  if (error) throw new PageForgePersistenceError(error.code);
  return data ? publicCollection.parse(data) : null;
}
