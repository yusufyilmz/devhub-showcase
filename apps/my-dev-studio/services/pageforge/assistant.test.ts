import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  buildPageForgeSiteProposal,
  editPageForgeSectionCopy,
} from "@shared/assistant/pageforge-proposal";
import { PageForgePersistenceError } from "@shared/lib/services/pageforge-drafts";
import { instantiatePageForgeTemplate } from "@shared/lib/services/pageforge-templates";

import { applyPageForgeProposal, generatePageForgeProposal } from "./assistant";

const owner = "11111111-1111-4111-8111-111111111111";
const another = "22222222-2222-4222-8222-222222222222";
const siteId = "33333333-3333-4333-8333-333333333333";
const requestId = "44444444-4444-4444-8444-444444444444";
const draft = instantiatePageForgeTemplate({
  choices: ["intro"],
  home: "intro",
  key: "product-launch@1",
  title: "Synthetic site",
});
const page = draft.pages[0]!;
const target = {
  expectedRevision: 2,
  pageId: page.id,
  placementId: page.document.placements[0]!.id,
  siteId,
};

const mocks = vi.hoisted(() => ({
  applyTemplate: vi.fn(),
  finish: vi.fn(),
  generateSection: vi.fn(),
  generateSite: vi.fn(),
  info: vi.fn(),
  readPage: vi.fn(),
  readSite: vi.fn(),
  reserve: vi.fn(),
  saveEdits: vi.fn(),
  usage: vi.fn(),
  workspace: vi.fn(),
}));

vi.mock("@/env", () => ({ env: { SUPABASE_SERVICE_ROLE_KEY: "synthetic-fixture-key" } }));
vi.mock("@/services/admin/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("@shared/lib/services/rate-limits", () => ({
  allowStudioAssistant: () => Promise.resolve(true),
}));
vi.mock("@shared/utils/logger", () => ({ logger: { info: mocks.info } }));
vi.mock("@shared/lib/services/pageforge-drafts", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@shared/lib/services/pageforge-drafts")>()),
  getPageForgeDrafts: async () => mocks,
}));
vi.mock("@shared/billing/server", async () => {
  const { runPremiumOperation } = await import("@shared/billing");
  return {
    premiumAiConfigured: () => true,
    runBilledOperation: (() => {
      const usage = { finish: mocks.finish, reserve: mocks.reserve };
      return (
        input: Parameters<typeof runPremiumOperation>[1],
        operation: () => Promise<unknown>,
      ) => runPremiumOperation(usage, input, operation);
    })(),
  };
});
vi.mock("@shared/assistant/pageforge-proposal", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@shared/assistant/pageforge-proposal")>()),
  PageForgeProposalModel: class {
    section = mocks.generateSection;
    site = mocks.generateSite;
  },
}));

const prompt = "This private fictional brief should never be logged";
const controller = () => new AbortController();

describe("PageForge assistant review and metering", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.workspace.mockResolvedValue({
      readProfile: async () => ({ id: "profile-fixture" }),
      user: { id: owner },
    });
    mocks.reserve.mockResolvedValue(true);
    mocks.finish.mockResolvedValue(undefined);
    mocks.usage.mockResolvedValue({ pages: { limit: 5 }, sites: { limit: 3, used: 0 } });
    mocks.readPage.mockResolvedValue({ ...page, revision: 2 });
    mocks.saveEdits.mockResolvedValue({ revision: 3 });
    mocks.generateSection.mockImplementation(
      async (_: string, before: Parameters<typeof editPageForgeSectionCopy>[0]) =>
        editPageForgeSectionCopy(before, {
          body: "A revised introduction",
          heading: "Proposed heading",
          label: "",
          missingFacts: [],
          summary: "Revised the introduction",
        }),
    );
  });

  it("applies only a confirmed target at its recorded revision, and refuses a foreign ticket", async () => {
    const { ticket } = await generatePageForgeProposal({
      prompt,
      requestId,
      signal: controller().signal,
      target,
    });
    expect(mocks.saveEdits).not.toHaveBeenCalled();
    const workspace = await mocks.workspace();
    mocks.workspace.mockResolvedValueOnce({ ...workspace, user: { id: another } });
    await expect(applyPageForgeProposal(ticket)).rejects.toMatchObject({ code: "40001" });
    expect(mocks.saveEdits).not.toHaveBeenCalled();
    await expect(applyPageForgeProposal(ticket)).resolves.toContain(target.pageId);
    expect(mocks.saveEdits).toHaveBeenCalledExactlyOnceWith(target, {
      expectedRevision: target.expectedRevision,
      operations: [
        {
          placementId: target.placementId,
          section: expect.objectContaining({ heading: "Proposed heading" }),
          type: "edit",
        },
      ],
      requestId,
    });
    expect(mocks.finish).toHaveBeenCalledExactlyOnceWith(requestId, "succeeded");
    expect(JSON.stringify(mocks.info.mock.calls)).not.toContain(prompt);
    expect(JSON.stringify(mocks.info.mock.calls)).not.toContain("synthetic-fixture-key");
  });

  it("rejects a stale section before generation and propagates stale edits at apply", async () => {
    mocks.readPage.mockResolvedValueOnce({ ...page, revision: 3 });
    await expect(
      generatePageForgeProposal({ prompt, requestId, signal: controller().signal, target }),
    ).rejects.toMatchObject({ code: "40001" });
    expect(mocks.reserve).not.toHaveBeenCalled();
    const { ticket } = await generatePageForgeProposal({
      prompt,
      requestId,
      signal: controller().signal,
      target,
    });
    mocks.saveEdits.mockRejectedValueOnce(new PageForgePersistenceError("40001"));
    await expect(applyPageForgeProposal(ticket)).rejects.toMatchObject({ code: "40001" });
    expect(mocks.saveEdits).toHaveBeenCalledExactlyOnceWith(
      target,
      expect.objectContaining({ expectedRevision: target.expectedRevision }),
    );
  });

  it("records malformed output and cancellation without writing or repeating a reservation", async () => {
    mocks.generateSection.mockImplementationOnce(async () =>
      editPageForgeSectionCopy(page.sections[0]!.document, {}),
    );
    await expect(
      generatePageForgeProposal({ prompt, requestId, signal: controller().signal, target }),
    ).rejects.toThrow();
    expect(mocks.finish).toHaveBeenCalledExactlyOnceWith(requestId, "failed");
    mocks.reserve.mockResolvedValueOnce(false);
    await expect(
      generatePageForgeProposal({ prompt, requestId, signal: controller().signal, target }),
    ).rejects.toThrow();
    expect(mocks.generateSection).toHaveBeenCalledTimes(1);
    const abort = controller();
    const retry = "55555555-5555-4555-8555-555555555555";
    mocks.generateSection.mockImplementationOnce(async () => abort.abort());
    await expect(
      generatePageForgeProposal({ prompt, requestId: retry, signal: abort.signal, target }),
    ).rejects.toThrow();
    expect(mocks.finish).toHaveBeenLastCalledWith(retry, "failed");
    expect(mocks.saveEdits).not.toHaveBeenCalled();
  });

  it("checks capacity before reservation and applies an accepted site proposal", async () => {
    mocks.usage.mockResolvedValueOnce({ pages: { limit: 5 }, sites: { limit: 3, used: 3 } });
    await expect(
      generatePageForgeProposal({ prompt, requestId, signal: controller().signal }),
    ).rejects.toMatchObject({ code: "PFG01" });
    expect(mocks.reserve).not.toHaveBeenCalled();
    mocks.generateSite.mockResolvedValue(
      buildPageForgeSiteProposal(
        {
          missingFacts: [],
          pages: [
            {
              blocks: [
                {
                  body: "Fictional body",
                  heading: "Hero",
                  kind: "hero",
                  label: "",
                  region: "hero",
                  target: "",
                },
              ],
              layout: "flow",
              slug: "home",
              title: "Home",
            },
          ],
          summary: "One page",
          title: "New site",
        },
        5,
      ),
    );
    const { ticket, proposal } = await generatePageForgeProposal({
      prompt,
      requestId,
      signal: controller().signal,
    });
    mocks.applyTemplate.mockResolvedValue(siteId);
    mocks.readSite.mockResolvedValue({ settings: { homePageId: target.pageId } });
    await expect(applyPageForgeProposal(ticket, "fictional-site")).resolves.toBe(
      `/studio/sites/${siteId}/pages/${target.pageId}`,
    );
    expect(mocks.applyTemplate).toHaveBeenCalledExactlyOnceWith(
      "site-ai@1",
      "fictional-site",
      expect.objectContaining({ pages: expect.any(Array) }),
      undefined,
      { id: requestId, selection: { proposal: requestId } },
    );
    const [, , saved] = mocks.applyTemplate.mock.calls[0]!;
    if (proposal.kind !== "site") throw new Error("Site proposal expected");
    expect(saved.pages[0].id).not.toBe(proposal.draft.pages[0]?.id);
  });
});
