"use server";

import { loadPageDraft, savePageDraft } from "@/services/pageforge/page-draft";

export async function loadPageDraftAction(siteId: string, pageId: string) {
  return loadPageDraft({ pageId, siteId });
}

export async function savePageDraftAction(siteId: string, pageId: string, body: string) {
  return savePageDraft({ pageId, siteId }, body);
}
