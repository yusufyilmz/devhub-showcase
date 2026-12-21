import { getPageForgeCollections } from "@internal/lib/services/pageforge-collections";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import {
  pageForgeTransferAssetIds,
  pageForgeTransferByteLimit,
} from "@internal/pageforge/transfer";
import type { PageForgeTransferDraft, PageForgeTransferResources } from "@internal/types/page";

export class MissingExportImage extends Error {}
export class ExportTooLarge extends Error {}

async function exportImages(siteId: string, ids: string[]) {
  if (!ids.length) return [];
  const media = await getPageForgeReleases();
  const available = new Map((await media.listAssets(siteId)).map((asset) => [asset.id, asset]));
  let size = 0;
  const images = ids.map((id) => {
    const asset = available.get(id);
    if (!asset || asset.status === "revoked") throw new MissingExportImage();
    size += 4 * Math.ceil(asset.bytes / 3);
    if (size > pageForgeTransferByteLimit) throw new ExportTooLarge();
    return asset;
  });
  const result: PageForgeTransferResources["assets"] = [];
  for (const { id, label, bytes } of images) {
    const data = await media.readDraftAsset(siteId, id);
    // PostgreSQL folds base64 lines. Keep canonical bytes in the file.
    const png = data?.replace(/\s/g, "");
    if (!png || Buffer.from(png, "base64").length !== bytes) throw new MissingExportImage();
    result.push({ id, label, png });
  }
  return result;
}

export async function exportSiteResources(siteId: string, pages: PageForgeTransferDraft["pages"]) {
  const store = await getPageForgeCollections();
  const drafts = await store.list(siteId);
  const assets = await exportImages(siteId, pageForgeTransferAssetIds(pages));
  // Archived pages retain their collection links for restoration on the source site.
  const exportedPageIds = new Set(pages.map(({ id }) => id));
  const collections = drafts.map(({ kind, slug, title, pageIds, entries }) => ({
    entries: entries.map(({ revision: _revision, ...entry }) => entry),
    kind,
    pageIds: pageIds.filter((id) => exportedPageIds.has(id)),
    slug,
    title,
  }));
  // An empty list still needs to be checked against any stale design bindings.
  return { assets, collections };
}
