import type { PageForgeEditRequest } from "@internal/pageforge/pages/edits";
import type { PageForgePageScope } from "@internal/types";

import { PageForgeDraftRepository } from "../../repositories/pageforge/drafts";
import { savePageForgeEdits } from "./save-page";
import { requirePageForgeSession } from "./session";

export { PageForgePersistenceError } from "./errors";

/** Draft workspace for the confirmed owner of the current session. */
export async function getPageForgeDrafts() {
  const { client, user } = await requirePageForgeSession();
  const drafts = new PageForgeDraftRepository(client, user.id);
  return {
    applyTemplate: drafts.applyTemplate.bind(drafts),
    claimHandle: drafts.claimHandle.bind(drafts),
    createFirstPage: drafts.createFirstPage.bind(drafts),
    createSite: drafts.createSite.bind(drafts),
    createTitledPage: drafts.createTitledPage.bind(drafts),
    listPages: drafts.listPages.bind(drafts),
    listSites: drafts.listSites.bind(drafts),
    managePage: drafts.managePage.bind(drafts),
    readBuilderRecord: drafts.readBuilderRecord.bind(drafts),
    readPage: drafts.readPage.bind(drafts),
    readPreview: drafts.readPreview.bind(drafts),
    readSite: drafts.readSite.bind(drafts),
    restorePage: drafts.restorePage.bind(drafts),
    saveBuilderRecord: drafts.saveBuilderRecord.bind(drafts),
    saveEdits: (scope: PageForgePageScope, edit: PageForgeEditRequest, source?: "companion") =>
      savePageForgeEdits(drafts, scope, edit, source),
    updateSiteSettings: drafts.updateSiteSettings.bind(drafts),
    usage: drafts.usage.bind(drafts),
  };
}
