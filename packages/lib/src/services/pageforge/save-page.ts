import { isDeepStrictEqual } from "node:util";

import {
  type PageForgeDraftRepository,
  type PageForgePageScope,
  PageForgePersistenceError,
} from "../../repositories/pageforge/drafts";
import { applyPageForgeEdits, type PageForgeEditRequest } from "./page-edits";

export async function savePageForgeEdits(
  repository: Pick<PageForgeDraftRepository, "readPage" | "readRequest" | "savePage">,
  scope: PageForgePageScope,
  { requestId, expectedRevision, operations }: PageForgeEditRequest,
) {
  const current = await repository.readPage(scope);
  if (!current) throw new PageForgePersistenceError("P0002");

  const request = { operations };
  const previous = await repository.readRequest(scope, requestId);
  if (previous) {
    if (
      previous.revision !== expectedRevision + 1 ||
      !isDeepStrictEqual(previous.request, request)
    ) {
      throw new PageForgePersistenceError("23505");
    }
    return { revision: previous.revision };
  }
  if (current.revision !== expectedRevision) throw new PageForgePersistenceError("40001");

  const content = applyPageForgeEdits(current, operations);
  return repository.savePage(scope, expectedRevision, requestId, request, content);
}

export { PageForgeEditError, pageForgeEditRequestSchema } from "./page-edits";
