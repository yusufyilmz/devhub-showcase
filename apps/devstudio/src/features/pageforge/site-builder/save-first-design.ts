import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { pageEditor } from "@internal/pageforge/pages";
import { logger } from "@internal/utils/logger";

import type { requirePageForgeBuilder } from "../access/builder-access";

type Drafts = Awaited<ReturnType<typeof requirePageForgeBuilder>>;

/**
 * Stores a new page's design, so the design editor opens it as saved. The page stays usable
 * without it: the editor then asks for a first save.
 */
export async function saveFirstDesign(drafts: Drafts, siteId: string, pageId: string) {
  try {
    const page = await drafts.readPage({ pageId, siteId });
    if (!page) return;
    await drafts.saveBuilderRecord({
      basePageRevision: page.revision,
      expectedRevision: 0,
      record: { kind: "page", page: pageEditor.groupOriginal(page), schemaVersion: 1 },
      recordId: pageId,
      siteId,
    });
  } catch (error) {
    // A retried request finds the design already there and must not replace it.
    if (error instanceof PageForgePersistenceError && error.code === "40001") return;
    logger.warn("PageForge could not save a first design");
  }
}
