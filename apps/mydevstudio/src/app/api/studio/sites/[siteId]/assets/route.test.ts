import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  motion: vi.fn(async () => "40000000-0000-4000-8000-000000000008"),
  prepare: vi.fn(async () => ({ poster: "PNG", video: "MP4" })),
  review: vi.fn<() => Promise<object | null>>(async () => ({})),
  upload: vi.fn(async () => "40000000-0000-4000-8000-000000000009"),
}));
vi.mock("@mydevstudio/services/auth", () => ({
  AuthAccessError: class extends Error {},
  sameOrigin: (request: Request) => request.headers.get("origin") === "https://studio.test",
}));
vi.mock("@/features/pageforge/access/builder-access", () => ({ isPageForgeEnabled: () => true }));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({
    review: mocks.review,
    uploadAsset: mocks.upload,
    uploadMotion: mocks.motion,
  }),
}));
vi.mock("@/features/pageforge/media/motion-rendition", () => ({
  MotionUnavailableError: class extends Error {},
  makePageForgeMotion: mocks.prepare,
}));
vi.mock("@/features/pageforge/media/image-rendition", () => ({
  makePageForgeRendition: async () => "encoded",
  pageForgeImageLimit: 2_000_000,
}));

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { MotionUnavailableError } from "../../../../../../features/pageforge/media/motion-rendition";
import { POST } from "./route";

const siteId = "10000000-0000-4000-8000-000000000001";
const params = Promise.resolve({ siteId });

function request(accept?: string, origin = "https://studio.test", motion = false) {
  const body = new FormData();
  body.set("label", "Harbour");
  body.set("requestId", "50000000-0000-4000-8000-000000000001");
  if (motion) body.set("motion", new File(["gif"], "harbour.gif", { type: "image/gif" }));
  else body.set("image", new File(["png"], "harbour.png", { type: "image/png" }));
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

  it("stores the processed poster and silent video together under the same request ID", async () => {
    const response = await POST(request("application/json", undefined, true), { params });
    expect(response.status).toBe(201);
    expect(mocks.motion).toHaveBeenCalledWith(
      siteId,
      "Harbour",
      { poster: "PNG", video: "MP4" },
      "50000000-0000-4000-8000-000000000001",
    );
    expect(mocks.upload).not.toHaveBeenCalled();
  });

  it("does not run conversion for an inaccessible site", async () => {
    mocks.review.mockResolvedValueOnce(null);
    const response = await POST(request("application/json", undefined, true), { params });
    expect(response.status).toBe(404);
    expect(mocks.prepare).not.toHaveBeenCalled();
  });

  it("keeps an unavailable converter distinct from invalid input without storing partial assets", async () => {
    mocks.prepare.mockRejectedValueOnce(new MotionUnavailableError());
    const response = await POST(request("application/json", undefined, true), { params });
    expect(await response.json()).toEqual({ result: "unavailable" });
    expect(mocks.motion).not.toHaveBeenCalled();
    expect(mocks.upload).not.toHaveBeenCalled();
  });

  it("reports a full allowance as JSON without an id", async () => {
    mocks.upload.mockRejectedValueOnce(new PageForgePersistenceError("PFG01"));
    const response = await POST(request("application/json"), { params });
    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({ result: "capacity" });
  });
});
