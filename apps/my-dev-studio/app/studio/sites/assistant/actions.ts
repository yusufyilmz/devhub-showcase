"use server";

import { z } from "zod";

import { pageForgeHandleSchema } from "@shared/lib/schemas/pageforge";

import { applyPageForgeProposal } from "@/services/pageforge/assistant";
import { pageForgeAssistantFailure } from "@/services/pageforge/assistant-error";
import { isPageForgeEnabled } from "@/services/pageforge/builder-access";

const proposalInput = z.strictObject({
  handle: pageForgeHandleSchema.optional(),
  ticket: z.string().min(1).max(220_000),
});

export async function applyPageForgeProposalAction(ticket: string, handle?: FormDataEntryValue) {
  if (!isPageForgeEnabled()) return { error: "PageForge is unavailable." };
  const input = proposalInput.safeParse({ handle, ticket });
  if (!input.success) return { error: "Invalid proposal request." };

  try {
    return { href: await applyPageForgeProposal(input.data.ticket, input.data.handle) };
  } catch (error) {
    return { error: pageForgeAssistantFailure(error).error };
  }
}
