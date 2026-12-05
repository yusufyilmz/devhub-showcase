import { getPageForgeReleaseRepository } from "@/services/pageforge/get-draft-repository";
import { readPageForgeBuilderPage } from "@/services/pageforge/read-builder-page";
import { PageBuilder } from "@/views/pageforge/page-builder";

import { setEditorImageApproval } from "../../../actions";
import { loadPageDraftAction, savePageDraftAction } from "./actions";

export default async function EditPage({
  params,
}: {
  params: Promise<{ siteId: string; pageId: string }>;
}) {
  const { site, page, pages, siteId, pageId } = await readPageForgeBuilderPage(params);
  const assets = await (await getPageForgeReleaseRepository()).listAssets(siteId);
  return (
    <PageBuilder
      approveImage={setEditorImageApproval.bind(null, siteId)}
      assets={assets}
      initial={page}
      loadAction={loadPageDraftAction.bind(null, siteId, pageId)}
      pageId={pageId}
      pages={pages}
      saveAction={savePageDraftAction.bind(null, siteId, pageId)}
      settings={site.settings}
      siteId={siteId}
    />
  );
}
