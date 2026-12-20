import type { Metadata } from "next";

import { PageDocument } from "@internal/pageforge/preview";

import { DraftUnavailable } from "@/features/pageforge/page-builder/DraftUnavailable";
import { readPageForgePreview } from "@/features/pageforge/page-builder/read-builder-page";
import { draftAssetPath, previewPath } from "@/features/pageforge/routes";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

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
  const result = await readPageForgePreview(params);
  if ("unreadable" in result) {
    const retry = previewPath(result.siteId, result.pageId);
    return <DraftUnavailable locale={await getInterfaceLocale(retry)} retry={retry} />;
  }
  const { assets, collections, site, page, pages, siteId, pageId } = result;
  const labels = Object.fromEntries(pages.map(({ id, title }) => [id, title]));
  return (
    <PageDocument
      assets={assets}
      assetUrl={(id) => draftAssetPath(siteId, id)}
      collections={collections}
      content={page.content}
      hrefForPage={(id) => (labels[id] ? previewPath(siteId, id) : undefined)}
      navigationLabels={labels}
      ownerPreview
      pageId={pageId}
      settings={site.settings}
    />
  );
}
