import { z } from "zod";

import { discoveryClient } from "../../db/supabase";
import {
  pageForgeIdSchema,
  pageForgePageContentSchema,
  pageForgeSettingsSchema,
} from "../../schemas/page/pageforge";
import type { SupabaseDbClient } from "../../types";
import { pageForgeCollectionProjectionSchema } from "./collections";
import { PageForgePersistenceError } from "./drafts";

const reviewSchema = z.object({
  active: pageForgeIdSchema.nullable(),
  collections: z
    .array(z.object({ published: z.number(), slug: z.string(), title: z.string() }))
    .default([]),
  handle: z.string().nullable(),
  history: z.array(z.object({ createdAt: z.string(), id: pageForgeIdSchema, number: z.number() })),
  pages: z.array(
    z.object({
      id: pageForgeIdSchema,
      revision: z.number(),
      slug: z.string(),
      title: z.string(),
      visible: z.boolean(),
    }),
  ),
  samples: z.array(z.string()),
  settings: pageForgeSettingsSchema,
  token: z.string().regex(/^[a-f0-9]{32}$/),
  unapprovedImages: z.number().int().nonnegative(),
});
export type PageForgeReview = z.output<typeof reviewSchema>;

const releaseSchema = z.object({
  alternates: z.record(z.string(), z.string()).default({}),
  collections: z.array(pageForgeCollectionProjectionSchema).default([]),
  content: pageForgePageContentSchema,
  handle: z.string().optional(),
  id: pageForgeIdSchema,
  locale: z.string().optional(),
  path: z.string(),
  routes: z.array(
    z.object({
      id: pageForgeIdSchema,
      locale: z.string().optional(),
      path: z.string(),
      sourceId: pageForgeIdSchema.optional(),
      title: z.string(),
    }),
  ),
  settings: pageForgeSettingsSchema,
});
const pathsSchema = z.array(z.object({ handle: z.string(), path: z.string() }));
const assetsSchema = z.array(
  z.object({
    bytes: z.number(),
    id: pageForgeIdSchema,
    label: z.string(),
    status: z.enum(["pending", "approved", "revoked"]),
  }),
);
export type PageForgeAsset = z.output<typeof assetsSchema>[number];

export class PageForgeReleaseRepository {
  constructor(private readonly client: SupabaseDbClient) {}

  async review(siteId: string) {
    const { data, error } = await this.client.rpc("pageforge_release_review", {
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data ? reviewSchema.parse(data) : null;
  }

  async change(
    siteId: string,
    kind: "publish" | "withdraw" | "restore",
    token: string,
    request: string,
    restoreId?: string,
  ) {
    const { error } = await this.client.rpc("pageforge_change_release", {
      change_kind: kind,
      change_request: request,
      restore_release: restoreId,
      review_token: token,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
  }

  async listAssets(siteId: string) {
    const { data, error } = await this.client.rpc("pageforge_list_assets", { target_site: siteId });
    if (error) throw new PageForgePersistenceError(error.code);
    return assetsSchema.parse(data);
  }

  /** Returns the new asset id when the database reports it. */
  async uploadAsset(
    siteId: string,
    label: string,
    encoded: string,
    requestId?: string,
  ): Promise<string | undefined> {
    const { data, error } = requestId
      ? await this.client.rpc("pageforge_allocate", {
          input: { label, png: encoded, site: siteId },
          operation: "image",
          request_id: requestId,
        })
      : await this.client.rpc("pageforge_upload_asset", {
          asset_label: label,
          png_base64: encoded,
          target_site: siteId,
        });
    if (error) throw new PageForgePersistenceError(error.code);
    const id = z.uuid().safeParse(data);
    return id.success ? id.data.toLowerCase() : undefined;
  }

  async setAssetApproval(siteId: string, assetId: string, approved: boolean) {
    const { error } = await this.client.rpc("pageforge_set_asset_approval", {
      approved,
      target_asset: assetId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
  }

  async readDraftAsset(siteId: string, assetId: string) {
    const { data, error } = await this.client.rpc("pageforge_read_draft_asset", {
      target_asset: assetId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
  }
}

export async function readPageForgeRelease(handle: string, path: string) {
  const client = discoveryClient();
  if (!client) return null;
  const { data, error } = await client.rpc("pageforge_read_release", {
    target_handle: handle,
    target_path: path,
  });
  if (error) throw new PageForgePersistenceError(error.code);
  return data ? releaseSchema.parse(data) : null;
}

export async function listPageForgePublicPaths() {
  const client = discoveryClient();
  if (!client) return [];
  const { data, error } = await client.rpc("pageforge_public_paths");
  if (error) throw new PageForgePersistenceError(error.code);
  return pathsSchema.parse(data);
}

export async function readPageForgePublicAsset(handle: string, assetId: string) {
  const client = discoveryClient();
  if (!client) return null;
  const { data, error } = await client.rpc("pageforge_read_public_asset", {
    target_asset: assetId,
    target_handle: handle,
  });
  if (error) throw new PageForgePersistenceError(error.code);
  return data;
}

export async function reportPageForgeRelease(
  handle: string,
  reason: "abuse" | "copyright" | "broken",
) {
  const client = discoveryClient();
  if (!client) return false;
  const { data, error } = await client.rpc("pageforge_report_release", {
    report_reason: reason,
    target_handle: handle,
  });
  if (error) throw new PageForgePersistenceError(error.code);
  return data;
}
