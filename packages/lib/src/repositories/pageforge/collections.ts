import type { z } from "zod";

import {
  pageForgeAuthoringSlugSchema,
  pageForgeCollectionDraftsSchema,
  pageForgeCollectionInputSchema,
  pageForgeEntryInputSchema,
  pageForgePublicCollectionSchema,
  pageForgeSlugSchema,
} from "@internal/types";
import type { SupabaseDbClient } from "@internal/types/supabase";

import { PageForgePersistenceError } from "../../services/pageforge/errors";

type CollectionInput = z.output<typeof pageForgeCollectionInputSchema>;
type EntryInput = z.output<typeof pageForgeEntryInputSchema>;

export class PageForgeCollectionRepository {
  constructor(private readonly client: SupabaseDbClient) {}

  async list(siteId: string) {
    const { data, error } = await this.client.rpc("pageforge_collection_drafts", {
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return pageForgeCollectionDraftsSchema.parse(data);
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
  client: SupabaseDbClient,
  handle: string,
  slug: string,
  entry: string | undefined,
  filter: string,
  page: number,
) {
  const { data, error } = await client.rpc("pageforge_read_collection", {
    collection_slug: slug,
    entry_slug: entry,
    filter_tag: filter,
    page_number: page,
    target_handle: handle,
  });
  if (error) throw new PageForgePersistenceError(error.code);
  return data ? pageForgePublicCollectionSchema.parse(data) : null;
}
