import type { Metadata } from "next";

import { PageForgePageComposition } from "@shared/ui_old/pageforge";

import { draftAssetPath, previewPath } from "@/services/pageforge/builder-paths";
import { readPageForgeBuilderPage } from "@/services/pageforge/read-builder-page";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Private site preview",
};
export const dynamic = "force-dynamic";

export default async function OwnerPreview({
  params,
}: {
  params: Promise<{ siteId: string; pageId: string }>;
}) {
  const { site, page, pages, siteId, pageId } = await readPageForgeBuilderPage(params);
  const labels = Object.fromEntries(pages.map(({ id, title }) => [id, title]));
  return (
    <PageForgePageComposition
      assetUrl={(id) => draftAssetPath(siteId, id)}
      content={page}
      hrefForPage={(id) => (labels[id] ? previewPath(siteId, id) : undefined)}
      navigationLabels={labels}
      pageId={pageId}
      settings={site.settings}
    />
  );
}
