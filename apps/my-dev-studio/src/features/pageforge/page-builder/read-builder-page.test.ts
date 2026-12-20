import { beforeEach, describe, expect, it, vi } from "vitest";

import { z } from "zod";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { readPageForgeBuilderPage, readPageForgePreview } from "./read-builder-page";

const mocks = vi.hoisted(() => ({
  list: vi.fn(),
  listAssets: vi.fn(),
  listPages: vi.fn(),
  readBuilderRecord: vi.fn(),
  readPage: vi.fn(),
  readPreview: vi.fn(),
  readSite: vi.fn(),
}));
vi.mock("../access/builder-access", () => ({ requirePageForgeBuilder: async () => mocks }));
vi.mock("@internal/lib/services/pageforge-collections", () => ({
  getPageForgeCollections: async () => mocks,
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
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
    mocks.list.mockResolvedValue([]);
    mocks.readPreview.mockResolvedValue({ content: { document: { schemaVersion: 2 } } });
  });
  it("matches the released six-item projection for this page and excludes private entries", async () => {
    mocks.listAssets.mockResolvedValue([]);
    const entries = ["draft", "withdrawn", "g", "f", "e", "d", "c", "b", "a"].map((slug) => ({
      body: "private detail",
      revision: 1,
      slug,
      status: slug.length === 1 ? "published" : slug,
      tags: [slug],
      title: slug,
    }));
    const journal = {
      entries,
      kind: "post",
      pageIds: [scope.pageId],
      slug: "journal",
      title: "News",
    };
    mocks.list.mockResolvedValue([journal, { ...journal, pageIds: [], slug: "other" }]);
    const result = await readPageForgePreview(Promise.resolve(scope));
    if ("unreadable" in result) throw new Error("Expected a readable preview");
    expect(mocks.list).toHaveBeenCalledWith(scope.siteId);
    expect(result.collections).toEqual([
      {
        entries: ["a", "b", "c", "d", "e", "f"].map((slug) => ({
          slug,
          tags: [slug],
          title: slug,
        })),
        kind: "post",
        page: 1,
        slug: "journal",
        tags: ["a", "b", "c", "d", "e", "f", "g"],
        title: "News",
        total: 7,
      },
    ]);
  });
  it("uses the same page-bound projection for an existing design in both owner views", async () => {
    const page = { document: { schemaVersion: 2 } };
    mocks.readPage.mockResolvedValue({ document: { schemaVersion: 1 } });
    mocks.readBuilderRecord.mockResolvedValue({ record: { kind: "page", page }, revision: 1 });
    mocks.listAssets.mockResolvedValue([]);
    mocks.list.mockResolvedValue([
      {
        entries: [
          {
            body: "private",
            slug: "spring",
            status: "published",
            summary: "Lunch",
            tags: [],
            title: "Menu",
          },
        ],
        kind: "post",
        pageIds: [scope.pageId],
        slug: "journal",
        title: "Journal",
      },
    ]);
    const preview = await readPageForgePreview(Promise.resolve(scope));
    const editor = await readPageForgeBuilderPage(Promise.resolve(scope));
    if ("unreadable" in editor || "unreadable" in preview)
      throw new Error("Expected a readable design");
    expect(editor.collections).toEqual(preview.collections);
    expect(editor.collections).toHaveLength(1);
    expect(JSON.stringify(editor.collections)).not.toContain("private");
  });
  it("keeps an unreadable saved design out of both views without opening an older editor", async () => {
    mocks.readPage.mockResolvedValue({ document: { schemaVersion: 1 } });
    mocks.readBuilderRecord.mockRejectedValue(new z.ZodError([]));
    const recovery = { ...scope, unreadable: true };
    await expect(readPageForgeBuilderPage(Promise.resolve(scope))).resolves.toEqual(recovery);
    await expect(readPageForgePreview(Promise.resolve(scope))).resolves.toEqual(recovery);
    expect(mocks.listAssets).not.toHaveBeenCalled();
    expect(mocks.list).not.toHaveBeenCalled();
  });
  it("handles unknown page formats without masking a missing owner or a denied read", async () => {
    mocks.readPage.mockRejectedValue(new z.ZodError([]));
    await expect(readPageForgeBuilderPage(Promise.resolve(scope))).resolves.toEqual({
      ...scope,
      unreadable: true,
    });
    mocks.readSite.mockResolvedValueOnce(null);
    await expect(readPageForgeBuilderPage(Promise.resolve(scope))).rejects.toThrow("not found");
    expect(mocks.readBuilderRecord).not.toHaveBeenCalled();
    const denied = new PageForgePersistenceError("42501");
    mocks.readBuilderRecord.mockRejectedValueOnce(denied);
    await expect(readPageForgePreview(Promise.resolve(scope))).rejects.toBe(denied);
  });
  it("allows the original builder only when the builder RPC is absent", async () => {
    mocks.readPage.mockResolvedValue({ document: { schemaVersion: 1 } });
    mocks.readBuilderRecord.mockRejectedValueOnce(new PageForgePersistenceError("PGRST202"));
    await expect(readPageForgeBuilderPage(Promise.resolve(scope))).resolves.toMatchObject({
      design: null,
      designAvailable: false,
    });
    expect(mocks.list).not.toHaveBeenCalled();
  });
  it("only requests site media after finding the page and excludes revoked files", async () => {
    mocks.listAssets.mockResolvedValue([
      { id: "a", status: "approved" },
      { id: "b", status: "revoked" },
    ]);
    const result = await readPageForgePreview(Promise.resolve(scope));
    if ("unreadable" in result) throw new Error("Expected a readable preview");
    expect(mocks.readPreview).toHaveBeenCalledWith(scope);
    expect(mocks.listAssets).toHaveBeenCalledWith(scope.siteId);
    expect(result.assets).toEqual(["a"]);
    expect(mocks.readPage).not.toHaveBeenCalled();
  });
  it("never falls back to another page or queries assets for a missing site", async () => {
    mocks.readSite.mockResolvedValue(null);
    await expect(readPageForgePreview(Promise.resolve(scope))).rejects.toThrow("not found");
    expect(mocks.listAssets).not.toHaveBeenCalled();
    expect(mocks.list).not.toHaveBeenCalled();
  });
  it("keeps editing on the existing reader and skips extra media lookups on v1", async () => {
    mocks.readPage.mockResolvedValue({ document: { schemaVersion: 1 } });
    const journal = {
      entries: [],
      kind: "post",
      pageIds: [scope.pageId],
      slug: "journal",
      title: "Journal",
    };
    mocks.list.mockResolvedValue([journal, { ...journal, pageIds: [], slug: "other" }]);
    await expect(readPageForgeBuilderPage(Promise.resolve(scope))).resolves.toMatchObject({
      collections: [{ slug: "journal" }],
      design: null,
    });
    expect(mocks.readPreview).not.toHaveBeenCalled();
    mocks.list.mockClear();
    mocks.readPreview.mockResolvedValue({ content: { document: { schemaVersion: 1 } } });
    await readPageForgePreview(Promise.resolve(scope));
    expect(mocks.listAssets).not.toHaveBeenCalled();
    expect(mocks.list).not.toHaveBeenCalled();
  });
});
