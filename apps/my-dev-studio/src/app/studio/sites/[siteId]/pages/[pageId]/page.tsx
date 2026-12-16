import { getPageForgeReleases } from "@shared/lib/services/pageforge-releases";

import { DesignBuilder } from "@/features/pageforge/page-builder/DesignBuilder";
import { DraftUnavailable } from "@/features/pageforge/page-builder/DraftUnavailable";
import { PageBuilder } from "@/features/pageforge/page-builder/PageBuilder";
import { readPageForgeBuilderPage } from "@/features/pageforge/page-builder/read-builder-page";
import { pagePath } from "@/features/pageforge/routes";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

import { setEditorImageApproval } from "../../../actions";
import { loadPageDraftAction, saveDesignAction, savePageDraftAction } from "./actions";

export default async function EditPage({
  searchParams,
  params,
}: {
  searchParams: Promise<{ builder?: string }>;
  params: Promise<{ siteId: string; pageId: string }>;
}) {
  const result = await readPageForgeBuilderPage(params);
  if ("unreadable" in result) {
    const retry = pagePath(result.siteId, result.pageId);
    return <DraftUnavailable locale={await getInterfaceLocale(retry)} retry={retry} />;
  }
  const { collections, design, designAvailable, site, page, pages, siteId, pageId } = result;
  const assets = await (await getPageForgeReleases()).listAssets(siteId);
  if (design || (designAvailable && (await searchParams).builder !== "original"))
    return (
      <DesignBuilder
        assets={assets.filter((a) => a.status !== "revoked")}
        collections={collections}
        initial={page}
        pageId={pageId}
        pages={pages}
        save={saveDesignAction.bind(null, siteId, pageId)}
        settings={site.settings}
        siteId={siteId}
        snapshot={design}
      />
    );
  return (
    <PageBuilder
      approveImage={setEditorImageApproval.bind(null, siteId)}
      assets={assets}
      designAvailable={designAvailable}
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
