import type { PageForgePageScope } from "@shared/types";

import { PageForgeDraftRepository } from "../../repositories/pageforge/drafts";
import type { PageForgeEditRequest } from "./page-edits";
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
    readPage: drafts.readPage.bind(drafts),
    readSite: drafts.readSite.bind(drafts),
    restorePage: drafts.restorePage.bind(drafts),
    saveEdits: (scope: PageForgePageScope, edit: PageForgeEditRequest) =>
      savePageForgeEdits(drafts, scope, edit),
    updateSiteSettings: drafts.updateSiteSettings.bind(drafts),
    usage: drafts.usage.bind(drafts),
  };
}
