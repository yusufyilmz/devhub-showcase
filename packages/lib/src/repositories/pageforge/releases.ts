import { z } from "zod";

import {
  pageForgeAssetsSchema,
  pageForgeCollectionProjectionSchema,
  pageForgeIdSchema,
  pageForgePageReaderSchema,
  pageForgeReviewSchema,
  pageForgeSettingsSchema,
} from "@internal/types";
import type { SupabaseDbClient } from "@internal/types/supabase";

import { PageForgePersistenceError } from "../../services/pageforge/errors";

const releaseSchema = z.object({
  alternates: z.record(z.string(), z.string()).default({}),
  assets: z.array(pageForgeIdSchema).default([]),
  collections: z.array(pageForgeCollectionProjectionSchema).default([]),
  content: pageForgePageReaderSchema,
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
export class PageForgeReleaseRepository {
  constructor(private readonly client: SupabaseDbClient) {}

  async review(siteId: string) {
    const { data, error } = await this.client.rpc("pageforge_release_review", {
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data ? pageForgeReviewSchema.parse(data) : null;
  }

  async setAudience(siteId: string, pageId: string, audience: "private" | "public", token: string) {
    const { error } = await this.client.rpc("pageforge_set_page_audience", {
      page_audience: audience,
      review_token: token,
      target_page: pageId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
  }

  async change(
    siteId: string,
    kind: "publish" | "withdraw" | "restore",
    token: string,
    request: string,
    restoreId?: string,
  ) {
    // Earlier databases publish every draft. Leave withdrawal available during rollout.
    if (kind !== "withdraw") {
      const review = await this.review(siteId);
      if (!review) throw new PageForgePersistenceError("P0002");
      if (
        !review.pages.length ||
        review.pages.some((page) => page.audience === undefined || page.included === undefined)
      )
        throw new PageForgePersistenceError("PFG02");
    }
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
    return pageForgeAssetsSchema.parse(data);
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

  async uploadMotion(
    siteId: string,
    label: string,
    media: { poster: string; video: string },
    requestId: string,
  ) {
    const { data, error } = await this.client.rpc("pageforge_upload_motion", {
      asset_label: label,
      mp4_base64: media.video,
      png_base64: media.poster,
      request_id: requestId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return z.uuid().parse(data).toLowerCase();
  }

  async readDraftMotion(siteId: string, assetId: string) {
    const { data, error } = await this.client.rpc("pageforge_read_draft_motion", {
      target_asset: assetId,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data;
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

export async function readPageForgeRelease(client: SupabaseDbClient, handle: string, path: string) {
  const { data, error } = await client.rpc("pageforge_read_release", {
    target_handle: handle,
    target_path: path,
  });
  if (error) throw new PageForgePersistenceError(error.code);
  return data ? releaseSchema.parse(data) : null;
}

export async function listPageForgePublicPaths(client: SupabaseDbClient) {
  const { data, error } = await client.rpc("pageforge_public_paths");
  if (error) throw new PageForgePersistenceError(error.code);
  return pathsSchema.parse(data);
}

export async function readPageForgePublicAsset(
  client: SupabaseDbClient,
  handle: string,
  assetId: string,
) {
  const { data, error } = await client.rpc("pageforge_read_public_asset", {
    target_asset: assetId,
    target_handle: handle,
  });
  if (error) throw new PageForgePersistenceError(error.code);
  return data;
}

export async function readPageForgePublicMotion(
  client: SupabaseDbClient,
  handle: string,
  assetId: string,
) {
  const { data, error } = await client.rpc("pageforge_read_public_motion", {
    target_asset: assetId,
    target_handle: handle,
  });
  if (error) throw new PageForgePersistenceError(error.code);
  return data;
}

export async function reportPageForgeRelease(
  client: SupabaseDbClient,
  handle: string,
  reason: "abuse" | "copyright" | "broken",
) {
  const { data, error } = await client.rpc("pageforge_report_release", {
    report_reason: reason,
    target_handle: handle,
  });
  if (error) throw new PageForgePersistenceError(error.code);
  return data;
}
