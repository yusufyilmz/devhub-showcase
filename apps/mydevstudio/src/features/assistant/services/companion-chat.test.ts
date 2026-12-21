import { beforeEach, describe, expect, it, vi } from "vitest";

import { answerFreeChat } from "./companion-chat";

const mock = vi.hoisted(() => ({
  answer: vi.fn(),
  billing: vi.fn(),
  quota: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/features/auth/services/get-auth", () => ({ requireWorkspace: mock.workspace }));
vi.mock("@/features/billing/services/server", () => ({ readAccountBillingSummary: mock.billing }));
vi.mock("@internal/assistant/studio", () => ({ answerStudioQuestion: mock.answer }));
vi.mock("@internal/lib/services/rate-limits", () => ({ freeChatAllowance: mock.quota }));
const input = {
  message: "How do I start?",
  profileId: "owner-profile",
  requestId: "aaaa1111-1111-4111-8111-111111111111",
};
describe("free companion replies", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mock.workspace.mockResolvedValue({
      readProfile: async () => ({ id: "owner-profile", profile: { private: "never" } }),
      user: { id: "owner" },
    });
    mock.billing.mockResolvedValue({ plan: "free" });
    mock.quota.mockResolvedValue(1);
    mock.answer.mockResolvedValue("hello ".repeat(170));
  });
  it("enforces 80 words before reserving and 150 words on the reply", async () => {
    expect(await answerFreeChat({ ...input, message: "x ".repeat(81) })).toMatchObject({
      ok: false,
      reason: "oversize",
    });
    expect(mock.quota).not.toHaveBeenCalled();
    const result = await answerFreeChat({ ...input, message: "x ".repeat(80) });
    expect(result.ok && result.text.split(" ")).toHaveLength(150);
    expect(mock.answer.mock.calls[0]?.[0]).toBe("x ".repeat(80).trim());
    expect(mock.quota).toHaveBeenLastCalledWith(
      "owner",
      "commit",
      input.requestId,
      expect.any(Number),
    );
  });
  it("rejects a third question, different workspace and Pro overage", async () => {
    mock.quota.mockResolvedValue(-1);
    expect(await answerFreeChat(input)).toMatchObject({ reason: "limit" });
    expect(await answerFreeChat({ ...input, profileId: "other" })).toMatchObject({ ok: false });
    mock.billing.mockResolvedValue({ plan: "pro" });
    expect(await answerFreeChat(input)).toMatchObject({ ok: false });
    expect(mock.answer).not.toHaveBeenCalled();
  });
  it("releases a reservation when the provider fails", async () => {
    mock.answer.mockRejectedValue(new Error("offline"));
    expect(await answerFreeChat(input)).toMatchObject({ ok: false });
    expect(mock.quota).toHaveBeenLastCalledWith(
      "owner",
      "release",
      input.requestId,
      expect.any(Number),
    );
  });
});
