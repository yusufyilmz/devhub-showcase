import { describe, expect, it, vi } from "vitest";

import { publishOperationalEvent, reportSyntheticFailure, sanitizeEvent } from "./safe-event";

const requestId = "00000000-0000-4000-8000-000000000009";

describe("safe operational events", () => {
  it("drops credentials, payloads, and buyer data", () => {
    const clean = sanitizeEvent({
      amountKurus: 150000,
      authorization: "Bearer secret",
      cookie: "session=secret",
      email: "buyer@example.test",
      environment: "staging",
      errorCode: "synthetic_failure",
      event: "telemetry.synthetic.failed",
      operation: "synthetic_probe",
      outcome: "failure",
      password: "hunter2",
      payload: { card: "4111111111111111" },
      release: "abc123",
      requestId,
    });
    const encoded = JSON.stringify(clean);
    expect(encoded).not.toContain("Bearer");
    expect(encoded).not.toContain("buyer@");
    expect(encoded).not.toContain("hunter2");
    expect(encoded).not.toContain("4111");
    expect(encoded).not.toContain("150000");
    expect(clean).toEqual({
      environment: "staging",
      errorCode: "synthetic_failure",
      event: "telemetry.synthetic.failed",
      operation: "synthetic_probe",
      outcome: "failure",
      release: "abc123",
      requestId,
    });
  });

  it("refuses a request id that is not an opaque uuid", () => {
    expect(
      sanitizeEvent({
        environment: "staging",
        event: "auction.offer.failed",
        operation: "place_auction_offer",
        outcome: "failure",
        release: "abc123",
        requestId: "buyer@example.test",
      }),
    ).toBeNull();
  });

  it("delivers a synthetic failure with environment, release, and request id", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    const event = await reportSyntheticFailure({
      destination: "https://alerts.example.test/hook",
      environment: "staging",
      fetchImpl,
      release: "abc123",
      requestId,
    });
    expect(event).toMatchObject({
      environment: "staging",
      errorCode: "synthetic_failure",
      event: "telemetry.synthetic.failed",
      release: "abc123",
      requestId,
    });
    expect(fetchImpl).toHaveBeenCalledOnce();
    const [url, init] = fetchImpl.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://alerts.example.test/hook");
    expect(JSON.parse(String(init.body))).toEqual(event);
  });

  it("keeps the operation successful when the alert destination is down", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error("network down"));
    await expect(
      publishOperationalEvent(
        {
          event: "order.payment.failed",
          operation: "pay_order",
          outcome: "failure",
          requestId,
        },
        {
          destination: "https://alerts.example.test/hook",
          environment: "staging",
          fetchImpl,
          release: "abc123",
        },
      ),
    ).resolves.toMatchObject({ outcome: "failure", requestId });
  });
});
