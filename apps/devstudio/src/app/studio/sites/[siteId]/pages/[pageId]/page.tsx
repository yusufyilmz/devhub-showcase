import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";

import { premiumAiConfigured } from "@/features/billing/services/server";
import { DesignBuilder } from "@/features/pageforge/page-builder/DesignBuilder";
import { DraftUnavailable } from "@/features/pageforge/page-builder/DraftUnavailable";
import { PageBuilder } from "@/features/pageforge/page-builder/PageBuilder";
import { readPageForgeBuilderPage } from "@/features/pageforge/page-builder/read-builder-page";
import { pagePath } from "@/features/pageforge/routes";
import { getInterfaceLocale } from "@/i18n/get-interface-locale";

import { setEditorImageApproval } from "../../../actions";
import { loadPageDraftAction, saveDesignAction, savePageDraftAction } from "./actions";
import { archivePreset, listPresets, loadPreset, savePreset } from "./preset-actions";
import {
  acceptPageAction,
  acceptSectionAction,
  proposePageAction,
  proposeSectionAction,
} from "./section-actions";

export const maxDuration = 60;

export default async function EditPage({
  searchParams,
  params,
}: {
  searchParams: Promise<{ builder?: string; editor?: string }>;
  params: Promise<{ siteId: string; pageId: string }>;
}) {
  const result = await readPageForgeBuilderPage(params);
  if ("unreadable" in result) {
    const retry = pagePath(result.siteId, result.pageId);
    return <DraftUnavailable locale={await getInterfaceLocale(retry)} retry={retry} />;
  }
  const { collections, design, designAvailable, site, page, pages, siteId, pageId } = result;
  const assets = await (await getPageForgeReleases()).listAssets(siteId);
  const query = await searchParams;
  if (design || (designAvailable && query.builder !== "original")) {
    const scope = { base: page.revision, pageId, siteId };
    return (
      <DesignBuilder
        assets={assets.filter((a) => a.status !== "revoked")}
        collections={collections}
        initial={page}
        pageAssistant={
          premiumAiConfigured()
            ? {
                accept: acceptPageAction.bind(null, scope),
                propose: proposePageAction.bind(null, scope),
              }
            : undefined
        }
        pageId={pageId}
        pages={pages}
        presets={{
          archive: archivePreset.bind(null, { pageId, siteId }),
          list: listPresets.bind(null, siteId),
          load: loadPreset.bind(null, { pageId, siteId }),
          save: savePreset.bind(null, { pageId, siteId }),
        }}
        recoveryOwner={result.recoveryOwner}
        save={saveDesignAction.bind(null, siteId, pageId)}
        sectionAssistant={
          premiumAiConfigured()
            ? {
                accept: acceptSectionAction.bind(null, scope),
                propose: proposeSectionAction.bind(null, scope),
              }
            : undefined
        }
        settings={site.settings}
        // Trial switch for the simple editor. Off unless the address asks for it.
        simpleEditor={query.editor === "simple"}
        siteId={siteId}
        snapshot={design}
      />
    );
  }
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
