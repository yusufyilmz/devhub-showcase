import { notFound } from "next/navigation";

import { z } from "zod";

import { PageForgePersistenceError } from "@shared/lib/services/pageforge-drafts";
import { getPageForgeReleases } from "@shared/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@shared/types";

import { requirePageForgeBuilder } from "../access/builder-access";

const scopeSchema = z.object({ pageId: pageForgeIdSchema, siteId: pageForgeIdSchema });

type Params = Promise<z.output<typeof scopeSchema>>;
type Drafts = Awaited<ReturnType<typeof requirePageForgeBuilder>>;
async function load<T>(
  params: Params,
  read: (drafts: Drafts, scope: z.output<typeof scopeSchema>) => Promise<T | null>,
) {
  const drafts = await requirePageForgeBuilder();
  const scope = scopeSchema.safeParse(await params);
  if (!scope.success) notFound();

  const { siteId, pageId } = scope.data;
  const [site, page, pages] = await Promise.all([
    drafts.readSite(siteId),
    read(drafts, scope.data),
    drafts.listPages(siteId),
  ]);
  if (!site || !page) notFound();
  const snapshot = await drafts
    .readBuilderRecord({ kind: "page", recordId: pageId, siteId })
    .catch((error: unknown) => {
      // Deploy readers before the database functions. Only the absent RPC allows legacy fallback.
      if (error instanceof PageForgePersistenceError && error.code === "PGRST202") return undefined;
      throw error;
    });
  const design =
    snapshot?.record.kind === "page"
      ? { base: snapshot.basePageRevision, page: snapshot.record.page, revision: snapshot.revision }
      : null;
  return { design, designAvailable: snapshot !== undefined, page, pageId, pages, site, siteId };
}

export function readPageForgeBuilderPage(params: Params) {
  return load(params, (drafts, scope) => drafts.readPage(scope));
}
export async function readPageForgePreview(params: Params) {
  const context = await load(params, (drafts, scope) => drafts.readPreview(scope));
  if (context.design) context.page.content = context.design.page;
  const assets =
    context.page.content.document.schemaVersion === 2
      ? (await (await getPageForgeReleases()).listAssets(context.siteId))
          .filter((asset) => asset.status !== "revoked")
          .map((asset) => asset.id)
      : [];
  return { ...context, assets };
}
