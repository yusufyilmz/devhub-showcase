import { beforeEach, describe, expect, it, vi } from "vitest";

import { readPageForgeBuilderPage, readPageForgePreview } from "./read-builder-page";

const mocks = vi.hoisted(() => ({
  listAssets: vi.fn(),
  listPages: vi.fn(),
  readBuilderRecord: vi.fn(),
  readPage: vi.fn(),
  readPreview: vi.fn(),
  readSite: vi.fn(),
}));
vi.mock("../builder-access", () => ({ requirePageForgeBuilder: async () => mocks }));
vi.mock("@shared/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => mocks,
}));
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
}));
const scope = {
  pageId: "10000000-0000-4000-8000-000000000001",
  siteId: "10000000-0000-4000-8000-000000000002",
};
describe("Owner preview", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.readBuilderRecord.mockResolvedValue(null);
    mocks.readSite.mockResolvedValue({ id: scope.siteId });
    mocks.listPages.mockResolvedValue([]);
    mocks.readPreview.mockResolvedValue({ content: { document: { schemaVersion: 2 } } });
  });
  it("only requests site media after finding the page and excludes revoked files", async () => {
    mocks.listAssets.mockResolvedValue([
      { id: "a", status: "approved" },
      { id: "b", status: "revoked" },
    ]);
    const result = await readPageForgePreview(Promise.resolve(scope));
    expect(mocks.readPreview).toHaveBeenCalledWith(scope);
    expect(mocks.listAssets).toHaveBeenCalledWith(scope.siteId);
    expect(result.assets).toEqual(["a"]);
    expect(mocks.readPage).not.toHaveBeenCalled();
  });
  it("never falls back to another page or queries assets for a missing site", async () => {
    mocks.readSite.mockResolvedValue(null);
    await expect(readPageForgePreview(Promise.resolve(scope))).rejects.toThrow("not found");
    expect(mocks.listAssets).not.toHaveBeenCalled();
  });
  it("keeps editing on the existing reader and skips extra media lookups on v1", async () => {
    mocks.readPage.mockResolvedValue({ document: { schemaVersion: 1 } });
    await readPageForgeBuilderPage(Promise.resolve(scope));
    expect(mocks.readPreview).not.toHaveBeenCalled();
    mocks.readPreview.mockResolvedValue({ content: { document: { schemaVersion: 1 } } });
    await readPageForgePreview(Promise.resolve(scope));
    expect(mocks.listAssets).not.toHaveBeenCalled();
  });
});
