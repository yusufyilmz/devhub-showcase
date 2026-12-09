import { describe, expect, it, vi } from "vitest";

import { submitOffer } from "./submit-offer";

const { placeAuctionOffer } = vi.hoisted(() => ({ placeAuctionOffer: vi.fn() }));
vi.mock("../../repositories/auctions", () => ({ placeAuctionOffer }));

const client = {} as Parameters<typeof submitOffer>[0];
const offer = {
  amount: 4000000,
  kind: "bid" as const,
  request: "00000000-0000-4000-8000-000000000001",
  target: "00000000-0000-4000-8000-000000000002",
};

describe("submitOffer", () => {
  it("reports a confirmed response for the submitted offer", async () => {
    placeAuctionOffer.mockResolvedValueOnce({
      data: { acceptedAt: "2026-11-23T12:00:00Z", amountKurus: 4000000, kind: "bid" },
      error: null,
    });

    await expect(submitOffer(client, offer)).resolves.toEqual({
      message: "",
      outcome: { amountKurus: 4000000, kind: "bid" },
      status: "success",
    });
  });

  it.each([
    null,
    {},
    { amountKurus: 4100000, kind: "bid" },
    { amountKurus: 4000000, kind: "buy_now" },
  ])("treats an uncertain or mismatched RPC result as retryable (%j)", async (data) => {
    placeAuctionOffer.mockResolvedValueOnce({ data, error: null });

    await expect(submitOffer(client, offer)).resolves.toEqual({
      code: "unknown",
      message: "",
      retryable: true,
      status: "error",
    });
  });

  it("reports a definitive request conflict without retrying", async () => {
    placeAuctionOffer.mockResolvedValueOnce({ data: null, error: { message: "request_conflict" } });

    await expect(submitOffer(client, offer)).resolves.toEqual({
      code: "request_conflict",
      message: "",
      status: "error",
    });
  });

  it.each([
    ["seller_cannot_bid", false],
    ["rate_limited", true],
  ])("handles a recorded %s denial from the RPC", async (code, retryable) => {
    placeAuctionOffer.mockResolvedValueOnce({ data: { errorCode: code }, error: null });

    await expect(submitOffer(client, offer)).resolves.toEqual({
      code,
      message: "",
      ...(retryable ? { retryable: true } : {}),
      status: "error",
    });
  });
});
