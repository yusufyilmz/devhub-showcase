"use client";

import { useRef, useState } from "react";

import { pageLimits } from "@shared/config";
import type { PageForgeDraft } from "@shared/lib/repositories/pageforge";
import { pageForgePageContentSchema } from "@shared/lib/schemas/pageforge";
import {
  applyPageForgeEdits,
  type PageForgeEditRequest,
} from "@shared/lib/services/pageforge-edits";

import type { loadPageDraft, savePageDraft } from "@/services/pageforge/page-draft";

export type LoadDraftAction = () => ReturnType<typeof loadPageDraft>;
export type SaveDraftAction = (body: string) => ReturnType<typeof savePageDraft>;
export type PageEdit = PageForgeEditRequest["operations"][number];

function serializeEdits(expectedRevision: number, operations: PageEdit[], requestId: string) {
  return JSON.stringify({ expectedRevision, operations, requestId });
}

export function usePageDraft(
  initial: PageForgeDraft,
  loadAction: LoadDraftAction,
  saveAction: SaveDraftAction,
) {
  const [draft, setDraft] = useState(initial);
  const [edits, setEdits] = useState<PageEdit[]>([]);
  const [busy, setBusy] = useState(false);
  const [conflict, setConflict] = useState(false);
  const [retry, setRetry] = useState(false);
  const [message, setMessage] = useState("");
  const request = useRef<string>(undefined);
  const inFlight = useRef(false);

  function apply(edit: PageEdit) {
    if (inFlight.current || retry) return false;
    const batch = [...edits, edit];
    // Reserve room for the largest revision after reapplying a conflicting draft.
    const estimatedBody = serializeEdits(
      2_147_483_646,
      batch,
      "00000000-0000-0000-0000-000000000000",
    );
    if (
      batch.length > pageLimits.placementsPerPage ||
      new TextEncoder().encode(estimatedBody).byteLength > pageLimits.bytes
    ) {
      setMessage("Save the current batch before applying more edits.");
      return false;
    }
    try {
      const next = applyPageForgeEdits(draft, [edit]);
      setDraft({ ...draft, ...next });
      setEdits(batch);
      if (!conflict) setMessage("");
      return true;
    } catch {
      setMessage("Check required fields, the link destination and the section limits.");
      return false;
    }
  }

  async function save() {
    if (inFlight.current || conflict || !edits.length) return;
    inFlight.current = true;
    setBusy(true);
    request.current ??= crypto.randomUUID();
    const requestId = request.current;
    try {
      const result = await saveAction(serializeEdits(draft.revision, edits, requestId));
      if ("status" in result) {
        handleSaveFailure(result.status);
        return;
      }
      if (!Number.isSafeInteger(result.revision)) throw new Error("Invalid revision");
      setDraft({ ...draft, revision: result.revision });
      setEdits([]);
      request.current = undefined;
      setRetry(false);
      setMessage("All changes saved.");
    } catch {
      setRetry(true);
      setMessage("The save could not be confirmed. Retry the same request to keep your edits.");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  function handleSaveFailure(status: number) {
    if (status >= 500) {
      setRetry(true);
      setMessage("The save could not be confirmed. Retry the same request to keep your edits.");
      return;
    }
    request.current = undefined;
    setRetry(false);
    if (status === 409) {
      setConflict(true);
      setMessage(
        "A newer revision was saved. Review the saved preview before reapplying your edits.",
      );
    } else {
      setMessage(
        "The page was not saved. Your edits are still here. Check the section fields and links before retrying.",
      );
    }
  }

  async function reapply() {
    if (inFlight.current || !conflict) return;
    inFlight.current = true;
    setBusy(true);
    try {
      const latest = await loadAction();
      if ("status" in latest) throw new Error(latest.error);
      const content = pageForgePageContentSchema.parse({
        document: latest.document,
        sections: latest.sections,
      });
      const merged = applyPageForgeEdits(content, edits);
      setDraft({ ...latest, ...merged });
      setConflict(false);
      setMessage("Edits reapplied to the latest revision. Review the canvas before saving.");
    } catch {
      setMessage(
        "Your edits are still on this page. They could not be reapplied because the latest page or section arrangement has changed.",
      );
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return {
    apply,
    busy,
    conflict,
    draft,
    hasEdits: edits.length > 0,
    message,
    reapply,
    retry,
    save,
  };
}
