import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { profile } from "@internal/types";
import { runPremiumOperation } from "@mystudio/services/billing";

const mocks = vi.hoisted(() => ({
  answer: vi.fn(),
  enabled: true,
  finish: vi.fn(),
  owner: "11111111-1111-4111-8111-111111111111",
  rate: vi.fn(),
  read: vi.fn(),
  reserve: vi.fn(),
  status: "active",
}));
vi.mock("@internal/lib/services/rate-limits", () => ({ allowPortfolioChat: mocks.rate }));
vi.mock("./portfolio-chat-model", () => ({
  PortfolioChatModel: class {
    answer = mocks.answer;
  },
}));
vi.mock("@internal/lib/services/published-profile", () => ({
  readPublicProfileByUsername: mocks.read,
}));

import { createPremiumPortfolioChat } from "./premium-portfolio-chat";

const { premiumChatAvailable, answerPremiumChat } = createPremiumPortfolioChat({
  configured: () =>
    Boolean(process.env.OPENAI_API_KEY && process.env.REDIS_URL && process.env.REDIS_TOKEN),
  premiumChatAccount: async () => (mocks.enabled && mocks.status === "active" ? mocks.owner : null),
  runBilledOperation: (input, operation) =>
    runPremiumOperation({ finish: mocks.finish, reserve: mocks.reserve }, input, operation),
  visitorAddress: async () => "192.0.2.1",
});

const input = {
  message: "What are Alex's skills?",
  requestId: "44444444-4444-4444-8444-444444444441",
  sessionId: "33333333-3333-4333-8333-333333333333",
  username: "alex",
};

describe("PremiumChat", () => {
  // Workers are reused, so a stubbed value would fail env validation in a later file.
  afterEach(() => vi.unstubAllEnvs());

  beforeEach(() => {
    vi.clearAllMocks();
    mocks.enabled = true;
    mocks.status = "active";
    for (const key of ["OPENAI_API_KEY", "REDIS_URL", "REDIS_TOKEN"]) vi.stubEnv(key, "test");
    mocks.read.mockResolvedValue({
      id: "22222222-2222-4222-8222-222222222222",
      isPublic: true,
      profile: { ...profile, name: "Alex" },
      revision: 3,
      updatedAt: "",
      username: "alex",
    });
    mocks.reserve.mockResolvedValue(true);
    mocks.finish.mockResolvedValue(undefined);
    mocks.rate.mockResolvedValue(true);
    mocks.answer.mockResolvedValue("Published skills");
  });
  it("builds public context server-side and reserves before answering", async () => {
    expect((await answerPremiumChat(input, new AbortController().signal)).answer).toBe(
      "Published skills",
    );
    expect(mocks.rate).toHaveBeenCalledWith("22222222-2222-4222-8222-222222222222", "192.0.2.1");
    expect(mocks.reserve).toHaveBeenCalledWith(
      mocks.owner,
      "22222222-2222-4222-8222-222222222222",
      "portfolio_chat",
      input.requestId,
    );
    expect(mocks.answer.mock.calls[0]?.[0].audience).toBe("public");
    expect(mocks.finish).toHaveBeenCalledWith(input.requestId, "succeeded");
  });
  it("withholds an answer if publication changes or is withdrawn during generation", async () => {
    mocks.answer.mockImplementationOnce(async () => {
      mocks.read.mockResolvedValue(null);
      return "Previously published information";
    });
    await expect(answerPremiumChat(input, new AbortController().signal)).rejects.toThrow(
      "published portfolio changed",
    );
  });
  it("denies disabled chat, unpaid accounts, missing profiles and exhausted quotas", async () => {
    mocks.enabled = false;
    await expect(answerPremiumChat(input, new AbortController().signal)).rejects.toThrow();
    mocks.enabled = true;
    mocks.status = "past_due";
    await expect(answerPremiumChat(input, new AbortController().signal)).rejects.toThrow();
    mocks.status = "active";
    mocks.reserve.mockResolvedValue(false);
    await expect(answerPremiumChat(input, new AbortController().signal)).rejects.toThrow();
    mocks.read.mockResolvedValue(null);
    await expect(answerPremiumChat(input, new AbortController().signal)).rejects.toThrow();
    expect(mocks.answer).not.toHaveBeenCalled();
  });
  it("keeps main portfolio chat separate and rejects client-injected context", async () => {
    expect(await premiumChatAvailable("main")).toBe(false);
    await expect(
      answerPremiumChat({ ...input, context: "forged" }, new AbortController().signal),
    ).rejects.toThrow();
    expect(mocks.answer).not.toHaveBeenCalled();
  });
  it("does not reserve paid usage when abuse limits reject the visitor", async () => {
    mocks.rate.mockResolvedValue(false);
    await expect(answerPremiumChat(input, new AbortController().signal)).rejects.toThrow();
    expect(mocks.reserve).not.toHaveBeenCalled();
    expect(mocks.answer).not.toHaveBeenCalled();
  });
  it("records uncertain provider failures without retrying", async () => {
    mocks.answer.mockRejectedValue(new Error("provider timeout"));
    await expect(answerPremiumChat(input, new AbortController().signal)).rejects.toThrow();
    expect(mocks.answer).toHaveBeenCalledTimes(1);
    expect(mocks.finish).toHaveBeenCalledWith(input.requestId, "failed");
  });
  it("does not read profiles, reserve or call the provider after cancellation", async () => {
    await expect(answerPremiumChat(input, AbortSignal.abort())).rejects.toThrow();
    expect(mocks.read).not.toHaveBeenCalled();
    expect(mocks.reserve).not.toHaveBeenCalled();
    expect(mocks.answer).not.toHaveBeenCalled();
  });
  it("does not invoke the provider when the deadline expires during reservation", async () => {
    const controller = new AbortController();
    mocks.reserve.mockImplementation(async () => {
      controller.abort();
      return true;
    });
    await expect(answerPremiumChat(input, controller.signal)).rejects.toThrow();
    expect(mocks.answer).not.toHaveBeenCalled();
    expect(mocks.finish).toHaveBeenCalledWith(input.requestId, "failed");
  });
});

// Keep per-test configuration mutable; production schemas are validated separately.
vi.mock("@internal/config/env", () => ({ env: process.env }));
