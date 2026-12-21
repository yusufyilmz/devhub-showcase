import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { renderPage } from "@internal/pageforge/pages";
import { pageForgePageDraftSchema, pageLimits } from "@internal/types/page";

import { requirePageForgeBuilder } from "../access/builder-access";

async function compareDesign(
  drafts: Awaited<ReturnType<typeof requirePageForgeBuilder>>,
  siteId: string,
  pageId: string,
  base: number,
  revision: number,
) {
  const unavailable = { error: "The draft changed. Reload before saving again." };
  try {
    // The owner-scoped page read excludes both archived pages and archived sites.
    const source = await drafts.readPage({ pageId, siteId });
    if (!source || source.revision !== base) return unavailable;
    const saved = await drafts.readBuilderRecord({ kind: "page", recordId: pageId, siteId });
    if (
      saved?.record.kind !== "page" ||
      saved.basePageRevision !== base ||
      saved.revision <= revision
    )
      return unavailable;
    return { conflict: { page: saved.record.page, revision: saved.revision } };
  } catch {
    return unavailable;
  }
}

export async function saveDesign(
  siteId: string,
  pageId: string,
  base: number,
  revision: number,
  body: string,
) {
  const drafts = await requirePageForgeBuilder();
  try {
    if (typeof body !== "string" || new TextEncoder().encode(body).length > pageLimits.bytes)
      return { error: "Page exceeds the save limit." };
    const page = pageForgePageDraftSchema.parse(JSON.parse(body));
    const [assets, pages] = await Promise.all([
      (await getPageForgeReleases()).listAssets(siteId),
      drafts.listPages(siteId),
    ]);
    const noop = () => null;
    renderPage(
      page,
      { group: noop, legacy: noop, original: noop, page: noop, section: noop, slot: noop },
      {
        resources: {
          assets: assets.filter((a) => a.status !== "revoked").map((a) => a.id),
          pages: pages.map((p) => p.id),
        },
      },
    );
    const next = await drafts.saveBuilderRecord({
      basePageRevision: base,
      expectedRevision: revision,
      record: { kind: "page", page, schemaVersion: 1 },
      recordId: pageId,
      siteId,
    });
    return { revision: next };
  } catch (error) {
    if (error instanceof PageForgePersistenceError && error.code === "40001")
      return compareDesign(drafts, siteId, pageId, base, revision);
    return { error: "Could not save this design. Check required fields, links and images." };
  }
}
