import type { Metadata } from "next";

import { PageDocument } from "@shared/pageforge/preview";

import { readPageForgePreview } from "@/features/pageforge/page-builder/read-builder-page";
import { draftAssetPath, previewPath } from "@/features/pageforge/routes";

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
  const { assets, site, page, pages, siteId, pageId } = await readPageForgePreview(params);
  const labels = Object.fromEntries(pages.map(({ id, title }) => [id, title]));
  return (
    <PageDocument
      assets={assets}
      assetUrl={(id) => draftAssetPath(siteId, id)}
      content={page.content}
      hrefForPage={(id) => (labels[id] ? previewPath(siteId, id) : undefined)}
      navigationLabels={labels}
      ownerPreview
      pageId={pageId}
      settings={site.settings}
    />
  );
}
