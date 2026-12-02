import { notFound } from "next/navigation";

import { z } from "zod";

import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { requirePageForgeBuilder } from "./builder-access";

const scopeSchema = z.object({ pageId: pageForgeIdSchema, siteId: pageForgeIdSchema });

export async function readPageForgeBuilderPage(
  params: Promise<{ siteId: string; pageId: string }>,
) {
  const repository = await requirePageForgeBuilder();
  const scope = scopeSchema.safeParse(await params);
  if (!scope.success) notFound();

  const { siteId, pageId } = scope.data;
  const [site, page, pages] = await Promise.all([
    repository.readSite(siteId),
    repository.readPage(scope.data),
    repository.listPages(siteId),
  ]);
  if (!site || !page) notFound();
  return { page, pageId, pages, site, siteId };
}
