import { notFound } from "next/navigation";

import { z } from "zod";

import { pageForgeIdSchema } from "@shared/types";

import { requirePageForgeBuilder } from "./builder-access";

const scopeSchema = z.object({ pageId: pageForgeIdSchema, siteId: pageForgeIdSchema });

export async function readPageForgeBuilderPage(
  params: Promise<{ siteId: string; pageId: string }>,
) {
  const drafts = await requirePageForgeBuilder();
  const scope = scopeSchema.safeParse(await params);
  if (!scope.success) notFound();

  const { siteId, pageId } = scope.data;
  const [site, page, pages] = await Promise.all([
    drafts.readSite(siteId),
    drafts.readPage(scope.data),
    drafts.listPages(siteId),
  ]);
  if (!site || !page) notFound();
  return { page, pageId, pages, site, siteId };
}
