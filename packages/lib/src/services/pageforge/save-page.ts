import { isDeepStrictEqual } from "node:util";

import { applyPageForgeEdits, type PageForgeEditRequest } from "@internal/pageforge/pages/edits";
import type { PageForgePageScope } from "@internal/types";

import type { PageForgeDraftRepository } from "../../repositories/pageforge/drafts";
import { PageForgePersistenceError } from "../../repositories/pageforge/errors";

export async function savePageForgeEdits(
  repository: Pick<PageForgeDraftRepository, "readPage" | "readRequest" | "savePage">,
  scope: PageForgePageScope,
  { requestId, expectedRevision, operations }: PageForgeEditRequest,
  source?: "companion",
) {
  const current = await repository.readPage(scope);
  if (!current) throw new PageForgePersistenceError("P0002");

  const request = source ? { operations, source } : { operations };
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
