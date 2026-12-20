import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  upload: vi.fn(async () => "40000000-0000-4000-8000-000000000009"),
}));
vi.mock("@mydevstudio/services/auth", () => ({
  AuthAccessError: class extends Error {},
  sameOrigin: (request: Request) => request.headers.get("origin") === "https://studio.test",
}));
vi.mock("@/features/pageforge/access/builder-access", () => ({ isPageForgeEnabled: () => true }));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({ uploadAsset: mocks.upload }),
}));
vi.mock("@/features/pageforge/media/image-rendition", () => ({
  makePageForgeRendition: async () => "encoded",
  pageForgeImageLimit: 2_000_000,
}));

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { POST } from "./route";

const siteId = "10000000-0000-4000-8000-000000000001";
const params = Promise.resolve({ siteId });

function request(accept?: string, origin = "https://studio.test") {
  const body = new FormData();
  body.set("label", "Harbour");
  body.set("requestId", "50000000-0000-4000-8000-000000000001");
  body.set("image", new File(["png"], "harbour.png", { type: "image/png" }));
  const headers = new Headers({ "content-length": "1000", origin });
  if (accept) headers.set("accept", accept);
  return new Request(`https://studio.test/api/studio/sites/${siteId}/assets`, {
    body,
    headers,
    method: "POST",
  });
}

describe("site image uploads", () => {
  beforeEach(() => vi.clearAllMocks());

  it("rejects cross-origin uploads before touching storage", async () => {
    expect((await POST(request("application/json", "https://other.test"), { params })).status).toBe(
      403,
    );
    expect(mocks.upload).not.toHaveBeenCalled();
  });

  it("redirects form uploads back to site images", async () => {
    const response = await POST(request(), { params });
    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toContain(`/studio/sites/${siteId}?media=uploaded`);
  });

  it("answers the page editor with the new image id as JSON", async () => {
    const response = await POST(request("application/json"), { params });
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({
      assetId: "40000000-0000-4000-8000-000000000009",
      result: "uploaded",
    });
  });

  it("reports a full allowance as JSON without an id", async () => {
    mocks.upload.mockRejectedValueOnce(new PageForgePersistenceError("PFG01"));
    const response = await POST(request("application/json"), { params });
    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({ result: "capacity" });
  });
});
