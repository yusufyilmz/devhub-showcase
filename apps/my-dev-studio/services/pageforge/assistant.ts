import {
  PageForgeProposalModel,
  type PageForgeTokenUsage,
} from "@shared/assistant/pageforge-proposal";
import { premiumAiConfigured, runBilledOperation } from "@shared/billing/server";
import {
  getPageForgeDrafts,
  PageForgePersistenceError,
} from "@shared/lib/services/pageforge-drafts";
import { clonePageForgeDraft } from "@shared/lib/services/pageforge-transfer";
import { allowStudioAssistant } from "@shared/lib/services/rate-limits";
import { pageLimits } from "@shared/types";
import { logger } from "@shared/utils/logger";

import { env } from "@/env";
import { requireWorkspace } from "@/services/admin/get-auth";

import type { PageForgeAssistantProposal, PageForgeAssistantTarget } from "./assistant-contract";
import { readPageForgeProposal, sealPageForgeProposal } from "./assistant-ticket";
import { pagePath, sitePath } from "./builder-paths";

const duration = 20 * 60_000;
type Drafts = Awaited<ReturnType<typeof getPageForgeDrafts>>;

export class PageForgeAssistantUnavailable extends Error {}

async function currentSection(drafts: Drafts, target: PageForgeAssistantTarget) {
  const draft = await drafts.readPage(target);
  if (!draft) throw new PageForgePersistenceError("P0002");
  if (draft.revision !== target.expectedRevision) throw new PageForgePersistenceError("40001");
  const placement = draft.document.placements.find(({ id }) => id === target.placementId);
  const section = draft.sections.find(({ id }) => id === placement?.sectionId);
  if (!section) throw new PageForgePersistenceError("P0002");
  return section.document;
}

async function newSiteCapacity(drafts: Drafts) {
  const usage = await drafts.usage();
  if (!usage || usage.sites.used >= usage.sites.limit) throw new PageForgePersistenceError("PFG01");
  return Math.min(usage.pages.limit, pageLimits.pages);
}

export async function generatePageForgeProposal(input: {
  prompt: string;
  requestId: string;
  signal: AbortSignal;
  target?: PageForgeAssistantTarget;
}) {
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key || !premiumAiConfigured()) throw new PageForgeAssistantUnavailable();
  const { readProfile, user } = await requireWorkspace();
  const snapshot = await readProfile();
  if (!snapshot?.id) throw new PageForgeAssistantUnavailable();
  const drafts = await getPageForgeDrafts();
  const { target, signal, requestId, prompt } = input;
  const before = target && (await currentSection(drafts, target));
  const limit = target ? 0 : await newSiteCapacity(drafts);
  if (!(await allowStudioAssistant(user.id))) throw new PageForgeAssistantUnavailable();
  const start = performance.now();
  let tokens: PageForgeTokenUsage | undefined;
  try {
    const proposal = await runBilledOperation(
      {
        accountId: user.id,
        feature: "studio_assistant",
        profileId: snapshot.id,
        requestId,
        signal,
      },
      async (): Promise<PageForgeAssistantProposal> => {
        const model = new PageForgeProposalModel(undefined, (used) => {
          tokens = used;
        });
        if (target && before) {
          const change = await model.section(prompt, before, signal);
          await currentSection(drafts, target);
          return { ...change, before, kind: "section", target };
        }
        const result = await model.site(prompt, limit, signal);
        return { ...result, kind: "site" };
      },
    );
    logger.info(
      { ...tokens, elapsedMs: Math.round(performance.now() - start), outcome: "succeeded" },
      "PageForge proposal request",
    );
    const ticket = sealPageForgeProposal(
      { expires: Date.now() + duration, owner: user.id, proposal, requestId },
      key,
    );
    return { proposal, ticket };
  } catch (error) {
    logger.info(
      {
        ...tokens,
        elapsedMs: Math.round(performance.now() - start),
        outcome: signal.aborted ? "canceled" : "failed",
      },
      "PageForge proposal request",
    );
    throw error;
  }
}

export async function applyPageForgeProposal(ticket: string, handle?: string) {
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new PageForgeAssistantUnavailable();
  const { user } = await requireWorkspace();
  const reviewed = readPageForgeProposal(ticket, user.id, key);
  if (!reviewed) throw new PageForgePersistenceError("40001");
  const { proposal, requestId } = reviewed;
  const drafts = await getPageForgeDrafts();
  if (proposal.kind === "section") {
    const { target, section } = proposal;
    await drafts.saveEdits(target, {
      expectedRevision: target.expectedRevision,
      operations: [{ placementId: target.placementId, section, type: "edit" }],
      requestId,
    });
    return pagePath(target.siteId, target.pageId);
  }
  if (!handle) throw new PageForgePersistenceError("22023");
  const draft = clonePageForgeDraft(proposal.draft);
  const site = await drafts.applyTemplate("site-ai@1", handle, draft, undefined, {
    id: requestId,
    selection: { proposal: requestId },
  });
  const home = (await drafts.readSite(site))?.settings.homePageId;
  return home ? pagePath(site, home) : sitePath(site);
}
