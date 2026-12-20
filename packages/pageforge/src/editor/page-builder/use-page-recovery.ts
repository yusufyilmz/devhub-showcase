import { useEffect, useState } from "react";

import { z } from "zod";

import { draftStorage } from "@internal/runtime/storage";
import {
  type PageForgePageDraft,
  pageForgeIdSchema,
  pageForgePageDraftSchema,
  pageLimits,
} from "@internal/types/page";

const lifetime = 24 * 60 * 60 * 1000;
const maxLength = pageLimits.bytes * 3 + 1024;
const record = z.strictObject({
  at: z.int().nonnegative(),
  base: z.int().nonnegative(),
  beforeAdd: pageForgePageDraftSchema.optional(),
  blockId: pageForgeIdSchema.optional(),
  key: z.string(),
  page: pageForgePageDraftSchema,
  pending: pageForgePageDraftSchema.optional(),
  revision: z.int().nonnegative(),
  sectionId: pageForgeIdSchema.optional(),
  version: z.literal(1),
});
type Recovery = z.output<typeof record>;
type Input = Omit<Recovery, "at" | "version" | "key"> & {
  dirty: boolean;
  sectionChanged: boolean;
  owner?: string;
  site: string;
  pageId: string;
};

function read(raw: string, key: string, current: PageForgePageDraft) {
  if (raw.length > maxLength) return;
  try {
    const item = record.parse(JSON.parse(raw));
    const age = Date.now() - item.at;
    if (item.key !== key || age < 0 || age >= lifetime) return;
    if (item.sectionId) {
      const selected = (page: PageForgePageDraft) =>
        page.sections.some((s) => s.id === item.sectionId);
      if (!selected(item.page) || (item.pending && !selected(item.pending))) return;
    } else if (item.beforeAdd || item.pending || item.blockId) return;
    // A save may have committed even if the response never reached this tab.
    if (!item.pending && JSON.stringify(item.page) === JSON.stringify(current)) return;
    return item;
  } catch {
    return;
  }
}

// The host supplies an opaque account scope only after a successful owner read.
// The existing sign-out handler clears this tab's recovery namespace. Store only
// validated documents and selection IDs, never asset bodies, prompts or history.
export function usePageRecovery({
  owner,
  site,
  pageId,
  base,
  revision,
  dirty,
  page,
  pending,
  sectionChanged,
  sectionId,
  blockId,
  beforeAdd,
}: Input) {
  const key = owner && draftStorage.key(owner, JSON.stringify(["page", site, pageId, 2]));
  const [initial] = useState(page);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [candidate, setCandidate] = useState<Recovery>();
  const [review, setReview] = useState(true);

  useEffect(() => {
    if (!key) return;
    const raw = draftStorage.read(key);
    const copy = raw ? read(raw, key, initial) : undefined;
    if (copy) setCandidate(copy);
    setFailed(raw === undefined || Boolean(raw && !copy && !draftStorage.remove(key)));
    setReady(true);
  }, [key, initial]);

  useEffect(() => {
    if (!candidate) return;
    const timeout = setTimeout(() => setCandidate(undefined), candidate.at + lifetime - Date.now());
    return () => clearTimeout(timeout);
  }, [candidate]);

  useEffect(() => {
    if (!key || !ready || candidate) return;
    if (!dirty) {
      if (!draftStorage.remove(key)) setFailed(true);
      return;
    }
    const raw = JSON.stringify({
      at: Date.now(),
      base,
      beforeAdd,
      blockId: sectionId ? blockId : undefined,
      key,
      page,
      pending: sectionChanged ? pending : undefined,
      revision,
      sectionId,
      version: 1,
    } satisfies Recovery);
    setFailed(raw.length > maxLength || !draftStorage.write(key, raw));
  }, [
    key,
    ready,
    candidate,
    dirty,
    page,
    pending,
    sectionChanged,
    beforeAdd,
    sectionId,
    blockId,
    base,
    revision,
  ]);

  return {
    candidate,
    failed,
    resolve: () => setCandidate(undefined),
    review,
    setReview,
    stale: candidate && (candidate.revision !== revision || candidate.base !== base),
  };
}
