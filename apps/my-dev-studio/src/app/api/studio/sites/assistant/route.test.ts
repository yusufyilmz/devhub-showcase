import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { AuthAccessError } from "@mydevstudio/services/auth";

import { POST } from "./route";

const mocks = vi.hoisted(() => ({ enabled: vi.fn(), generate: vi.fn() }));
vi.mock("@/features/pageforge/access/builder-access", () => ({
  isPageForgeEnabled: mocks.enabled,
}));
vi.mock("@/features/pageforge/assistant/assistant", () => ({
  generatePageForgeProposal: mocks.generate,
}));

const origin = "https://studio.test";
const requestId = "10000000-0000-4000-8000-000000000001";
const input = { action: "propose", prompt: "Build a bakery site", requestId };
function request(body: unknown = input, source = origin, signal?: AbortSignal) {
  return new Request(`${origin}/api/studio/sites/assistant`, {
    body: JSON.stringify(body),
    headers: { "Content-Type": "application/json", Origin: source },
    method: "POST",
    signal,
  });
}

describe("PageForge proposal endpoint", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.enabled.mockReturnValue(true);
  });

  it("returns a private proposal for review without applying it", async () => {
    const result = { proposal: { kind: "site" }, ticket: "review" };
    mocks.generate.mockResolvedValue(result);
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(await response.json()).toEqual(result);
    expect(mocks.generate).toHaveBeenCalledWith(
      expect.objectContaining({ prompt: input.prompt, requestId }),
    );
  });

  it("checks the feature and origin before generating", async () => {
    mocks.enabled.mockReturnValueOnce(false);
    expect((await POST(request())).status).toBe(404);
    expect((await POST(request(input, "https://other.test"))).status).toBe(403);
    expect(mocks.generate).not.toHaveBeenCalled();
  });

  it("rejects writes, invalid targets, oversized bodies and empty prompts before billing", async () => {
    for (const patch of [
      { action: "apply" },
      { target: {} },
      { prompt: "  " },
      { owner: "another" },
    ]) {
      expect((await POST(request({ ...input, ...patch }))).status).toBe(400);
    }
    expect((await POST(request({ ...input, prompt: "x".repeat(240_000) }))).status).toBe(413);
    expect(mocks.generate).not.toHaveBeenCalled();
  });

  it("maps authorization and revision failures without exposing provider errors", async () => {
    mocks.generate
      .mockRejectedValueOnce(new AuthAccessError())
      .mockRejectedValueOnce(new PageForgePersistenceError("40001"))
      .mockRejectedValueOnce(new Error("provider details"));
    expect((await POST(request())).status).toBe(403);
    expect((await POST(request())).status).toBe(409);
    const failure = await POST(request());
    expect(failure.status).toBe(503);
    expect(await failure.text()).not.toContain("provider details");
  });

  it("forwards the revision and cancels work when the client disconnects", async () => {
    const controller = new AbortController();
    const target = {
      expectedRevision: 3,
      pageId: requestId,
      placementId: requestId,
      siteId: requestId,
    };
    mocks.generate.mockImplementationOnce(({ signal }) => {
      controller.abort();
      signal.throwIfAborted();
    });
    const response = await POST(request({ ...input, target }, origin, controller.signal));
    expect(response.status).toBe(408);
    expect(mocks.generate).toHaveBeenCalledWith(expect.objectContaining({ target }));
  });
});
