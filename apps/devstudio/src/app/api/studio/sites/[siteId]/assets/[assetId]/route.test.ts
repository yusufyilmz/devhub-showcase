import { afterEach, describe, expect, it, vi } from "vitest";

import { GET } from "./route";

const mocks = vi.hoisted(() => ({
  poster: vi.fn(async () => "cG5n"),
  video: vi.fn<() => Promise<string | null>>(async () => "MTIzNA=="),
}));
vi.mock("@/features/pageforge/access/builder-access", () => ({ isPageForgeEnabled: () => true }));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({
    readDraftAsset: mocks.poster,
    readDraftMotion: mocks.video,
  }),
}));

const siteId = "10000000-0000-4000-8000-000000000001";
const assetId = "40000000-0000-4000-8000-000000000009";
const params = Promise.resolve({ assetId, siteId });
const url = `https://studio.test/api/studio/sites/${siteId}/assets/${assetId}`;

describe("PageForge siteId media", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });
  it("loads the poster by default", async () => {
    const response = await GET(new Request(url), { params });
    expect(response.headers.get("content-type")).toBe("image/png");
    expect(mocks.poster).toHaveBeenCalledWith(siteId, assetId);
    expect(mocks.video).not.toHaveBeenCalled();
  });
  it("checks access for every clip range, including after revocation", async () => {
    const read = () =>
      GET(new Request(`${url}?motion=1`, { headers: { range: "bytes=0-1" } }), { params });
    const first = await read();
    expect(first.status).toBe(206);
    expect(await first.text()).toBe("12");
    expect(mocks.video).toHaveBeenCalledWith(siteId, assetId);
    mocks.video.mockResolvedValueOnce(null);
    const missing = await read();
    expect(missing.status).toBe(404);
    expect(await missing.text()).toBe("");
    expect(mocks.poster).not.toHaveBeenCalled();
  });
  it("rejects malformed asset identifiers before loading", async () => {
    const response = await GET(new Request(`${url}?motion=1`), {
      params: Promise.resolve({ assetId: "invalid", siteId }),
    });
    expect(response.status).toBe(404);
    expect(mocks.video).not.toHaveBeenCalled();
  });
});
