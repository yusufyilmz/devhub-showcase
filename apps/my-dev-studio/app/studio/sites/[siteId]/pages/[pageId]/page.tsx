import { getPageForgeReleaseRepository } from "@/services/pageforge/get-draft-repository";
import { readPageForgeBuilderPage } from "@/services/pageforge/read-builder-page";
import { PageBuilder } from "@/views/pageforge/page-builder";

export default async function EditPage({
  params,
}: {
  params: Promise<{ siteId: string; pageId: string }>;
}) {
  const { site, page, pages, siteId, pageId } = await readPageForgeBuilderPage(params);
  const assets = await (await getPageForgeReleaseRepository()).listAssets(siteId);
  return (
    <PageBuilder
      assets={assets}
      initial={page}
      pageId={pageId}
      pages={pages}
      settings={site.settings}
      siteId={siteId}
    />
  );
}
