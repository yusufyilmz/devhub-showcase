import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  finish: vi.fn(),
  prep: vi.fn(),
  rate: vi.fn(),
  read: vi.fn(),
  reserve: vi.fn(),
  workspace: vi.fn(),
}));

vi.mock("@/features/auth/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("@shared/lib/services/rate-limits", () => ({ allowStudioAssistant: mocks.rate }));
vi.mock("@shared/assistant/jobs", () => ({ proposeInterviewPrep: mocks.prep }));
vi.mock("@shared/billing/server", async () => {
  const { runPremiumOperation } = await import("@shared/billing");
  return {
    premiumAiConfigured: () => Boolean(process.env.OPENAI_API_KEY),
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

import { prepareInterview } from "./interview-prep";

const requestId = "33333333-3333-4333-8333-333333333333";
const input = {
  evidence: [{ facts: ["Built a checkout flow"], title: "Payments" }],
  job: "Senior frontend engineer",
  requestId,
};

describe("interview prep service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("OPENAI_API_KEY", "test");
    mocks.read.mockResolvedValue({ id: "profile-1", revision: 2 });
    mocks.workspace.mockResolvedValue({
      readProfile: mocks.read,
      user: { id: "11111111-1111-4111-8111-111111111111" },
    });
    mocks.rate.mockResolvedValue(true);
    mocks.reserve.mockResolvedValue(true);
    mocks.finish.mockResolvedValue(undefined);
    mocks.prep.mockResolvedValue({ questions: ["Tell me about checkout"] });
  });

  it("requires a confirmed owner before any provider call", async () => {
    mocks.workspace.mockRejectedValueOnce(new ProfileAccessError());
    expect(await prepareInterview(input)).toMatchObject({ ok: false, status: 403 });
    expect(mocks.prep).not.toHaveBeenCalled();
  });

  it("returns the prep for the owner and reserves usage under the owner's profile", async () => {
    expect(await prepareInterview(input)).toEqual({
      ok: true,
      prep: { questions: ["Tell me about checkout"] },
    });
    expect(mocks.reserve).toHaveBeenCalledWith(
      "11111111-1111-4111-8111-111111111111",
      "profile-1",
      "studio_assistant",
      requestId,
    );
  });

  it("validates the request before the attempt limit or provider", async () => {
    expect(await prepareInterview({ ...input, job: "" })).toMatchObject({ ok: false, status: 400 });
    expect(await prepareInterview({ ...input, requestId: "not-a-uuid" })).toMatchObject({
      ok: false,
      status: 400,
    });
    expect(mocks.rate).not.toHaveBeenCalled();
    expect(mocks.prep).not.toHaveBeenCalled();
  });

  it("rejects oversized evidence before the attempt limit", async () => {
    const big = { ...input, job: "x".repeat(76_000) };
    expect(await prepareInterview(big)).toMatchObject({ ok: false, status: 413 });
    expect(mocks.rate).not.toHaveBeenCalled();
  });

  it("returns a limit result when the attempt limit is reached", async () => {
    mocks.rate.mockResolvedValue(false);
    expect(await prepareInterview(input)).toMatchObject({ ok: false, status: 429 });
    expect(mocks.prep).not.toHaveBeenCalled();
  });

  it("fails closed without calling the provider when unconfigured", async () => {
    vi.stubEnv("OPENAI_API_KEY", "");
    expect(await prepareInterview(input)).toMatchObject({ ok: false, status: 503 });
    expect(mocks.prep).not.toHaveBeenCalled();
  });

  it("does not echo a provider error", async () => {
    mocks.prep.mockRejectedValueOnce(new Error("provider said secret-detail"));
    const result = await prepareInterview(input);
    expect(result).toMatchObject({ ok: false, status: 503 });
    expect(JSON.stringify(result)).not.toContain("secret-detail");
  });
});
