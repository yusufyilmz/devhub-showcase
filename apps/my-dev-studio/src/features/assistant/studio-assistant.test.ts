import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { profile } from "@shared/types";

const mocks = vi.hoisted(() => ({
  finish: vi.fn(),
  propose: vi.fn(),
  rate: vi.fn(),
  read: vi.fn(),
  requireOwner: vi.fn(),
  reserve: vi.fn(),
  save: vi.fn(),
  summary: vi.fn(),
  workspace: vi.fn(),
}));

vi.mock("@/features/auth/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("@shared/lib/services/rate-limits", () => ({ allowStudioAssistant: mocks.rate }));
vi.mock("@shared/assistant/studio", () => ({
  PortfolioEditModel: class {
    propose = mocks.propose;
  },
}));
vi.mock("@shared/billing/server", async () => {
  const { runPremiumOperation } = await import("@shared/billing");
  return {
    premiumAiConfigured: () =>
      Boolean(
        process.env.OPENAI_API_KEY &&
          process.env.REDIS_URL &&
          process.env.REDIS_TOKEN &&
          process.env.SUPABASE_SERVICE_ROLE_KEY,
      ),
    readAccountBillingSummary: (id: string) => mocks.summary(id),
    runBilledOperation: (() => {
      const usage = { finish: mocks.finish, reserve: mocks.reserve };
      return (
        input: Parameters<typeof runPremiumOperation>[1],
        operation: () => Promise<unknown>,
      ) => runPremiumOperation(usage, input, operation);
    })(),
  };
});

import { ProfileAccessError } from "@shared/lib/services/profile";

import { assistantStatus, proposeStudioEdit } from "./studio-assistant";

const account = "11111111-1111-4111-8111-111111111111";
const id = "22222222-2222-4222-8222-222222222222";
const snapshot = { id, isPublic: false, profile, revision: 2, updatedAt: "", username: "alex" };
const input = {
  draft: profile,
  message: "Use a violet accent",
  profileId: id,
  requestId: "33333333-3333-4333-8333-333333333333",
  revision: 2,
};

describe("studio assistant service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    for (const key of ["OPENAI_API_KEY", "REDIS_TOKEN", "SUPABASE_SERVICE_ROLE_KEY"])
      vi.stubEnv(key, "test");
    vi.stubEnv("REDIS_URL", "https://redis.example.test");
    mocks.read.mockResolvedValue(snapshot);
    mocks.workspace.mockResolvedValue({
      readProfile: mocks.read,
      service: { requireOwner: mocks.requireOwner },
      user: { id: account },
    });
    mocks.requireOwner.mockResolvedValue(undefined);
    mocks.summary.mockResolvedValue({
      assignedProfileId: id,
      limits: { studio_assistant: 10 },
      plan: "pro",
      usage: { studio_assistant: 0 },
    });
    mocks.rate.mockResolvedValue(true);
    mocks.reserve.mockResolvedValue(true);
    mocks.finish.mockResolvedValue(undefined);
    mocks.propose.mockResolvedValue({ changes: [], summary: "Suggestion" });
  });
  afterEach(() => vi.unstubAllEnvs());

  describe("status", () => {
    it("reports availability for the owner's assigned Pro profile", async () => {
      expect(await assistantStatus()).toEqual({ enabled: true, limit: 10, ok: true, usage: 0 });
    });

    it("keeps reviewed commands available to the assigned Pro owner without a model", async () => {
      vi.stubEnv("OPENAI_API_KEY", "");
      expect(await assistantStatus(true)).toMatchObject({ canEdit: true, enabled: false });
      mocks.summary.mockResolvedValue({
        assignedProfileId: "another-profile",
        limits: { studio_assistant: 10 },
        plan: "pro",
        usage: { studio_assistant: 0 },
      });
      expect(await assistantStatus(true)).toMatchObject({ canEdit: false, enabled: false });
    });

    it("reports exhausted allowance as unavailable", async () => {
      mocks.summary.mockResolvedValue({
        assignedProfileId: id,
        limits: { studio_assistant: 10 },
        plan: "pro",
        usage: { studio_assistant: 10 },
      });
      expect(await assistantStatus()).toMatchObject({ enabled: false, ok: true });
    });

    it("requires a confirmed owner", async () => {
      mocks.workspace.mockRejectedValueOnce(new ProfileAccessError());
      expect(await assistantStatus()).toMatchObject({ ok: false, status: 403 });
    });
  });

  describe("proposal", () => {
    it("returns a proposal for the owner's private knowledge and reserves usage without saving", async () => {
      const result = await proposeStudioEdit(input);
      expect(result).toEqual({
        ok: true,
        proposal: { changes: [], summary: "Suggestion" },
        revision: 2,
      });
      expect(mocks.reserve).toHaveBeenCalledWith(account, id, "studio_assistant", input.requestId);
      expect(mocks.propose.mock.calls[0]?.[0].audience).toBe("owner");
      expect(mocks.save).not.toHaveBeenCalled();
    });

    it("denies another profile's id and stale revisions before any provider call", async () => {
      expect(await proposeStudioEdit({ ...input, profileId: "managed-record" })).toMatchObject({
        ok: false,
        status: 403,
      });
      expect(await proposeStudioEdit({ ...input, revision: 1 })).toMatchObject({
        ok: false,
        status: 409,
      });
      mocks.workspace.mockRejectedValueOnce(new ProfileAccessError());
      expect(await proposeStudioEdit(input)).toMatchObject({ ok: false, status: 403 });
      expect(mocks.propose).not.toHaveBeenCalled();
    });

    it("rejects forged context fields and unavailable configuration", async () => {
      expect(await proposeStudioEdit({ ...input, isPublic: true })).toMatchObject({
        ok: false,
        status: 400,
      });
      mocks.reserve.mockResolvedValue(false);
      expect(await proposeStudioEdit(input)).toMatchObject({ ok: false, status: 503 });
      expect(mocks.propose).not.toHaveBeenCalled();
      vi.stubEnv("OPENAI_API_KEY", "");
      expect(await proposeStudioEdit(input)).toMatchObject({ ok: false, status: 503 });
    });

    it("refuses a result after a concurrent saved update", async () => {
      mocks.read
        .mockResolvedValueOnce(snapshot)
        .mockResolvedValueOnce({ ...snapshot, revision: 3 });
      expect(await proposeStudioEdit(input)).toMatchObject({ ok: false, status: 409 });
      expect(mocks.save).not.toHaveBeenCalled();
    });

    it("rejects oversized drafts and unpaid users before any rate or paid reservation", async () => {
      expect(await proposeStudioEdit({ ...input, message: "x".repeat(250_001) })).toMatchObject({
        ok: false,
        status: 413,
      });
      mocks.summary.mockResolvedValue({
        assignedProfileId: null,
        limits: { studio_assistant: 0 },
        plan: "free",
        usage: { studio_assistant: 0 },
      });
      expect(await proposeStudioEdit(input)).toMatchObject({ ok: false, status: 503 });
      expect(mocks.rate).not.toHaveBeenCalled();
      expect(mocks.reserve).not.toHaveBeenCalled();
    });

    it("returns a limit result when the per-minute attempt limit is reached", async () => {
      mocks.rate.mockResolvedValue(false);
      expect(await proposeStudioEdit(input)).toMatchObject({ ok: false, status: 429 });
      expect(mocks.propose).not.toHaveBeenCalled();
    });
  });
});
