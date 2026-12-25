import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { journalDesign } from "@/components/pageforge/page-builder/DesignBuilder.fixtures";

import { saveDesign } from "./save-design";

const mocks = vi.hoisted(() => ({
  listAssets: vi.fn(),
  listPages: vi.fn(),
  readBuilderRecord: vi.fn(),
  readPage: vi.fn(),
  saveBuilderRecord: vi.fn(),
}));
vi.mock("../access/builder-access", () => ({ requirePageForgeBuilder: async () => mocks }));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => mocks,
}));

const { siteId, pageId, snapshot } = journalDesign;
const latest = {
  basePageRevision: snapshot.base,
  record: { kind: "page", page: snapshot.page, schemaVersion: 1 },
  revision: snapshot.revision + 1,
};
const save = () =>
  saveDesign(siteId, pageId, snapshot.base, snapshot.revision, JSON.stringify(snapshot.page));

describe("Page design save conflicts", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.listAssets.mockResolvedValue([]);
    mocks.listPages.mockResolvedValue(journalDesign.pages);
    mocks.readPage.mockResolvedValue({ revision: snapshot.base });
    mocks.readBuilderRecord.mockResolvedValue(latest);
    mocks.saveBuilderRecord.mockRejectedValue(new PageForgePersistenceError("40001"));
  });

  it("compares the newer active design from the same owner without retrying the write", async () => {
    await expect(save()).resolves.toEqual({
      conflict: { page: snapshot.page, revision: latest.revision },
    });
    expect(mocks.readPage).toHaveBeenCalledWith({ pageId, siteId });
    expect(mocks.readBuilderRecord).toHaveBeenCalledWith({
      kind: "page",
      recordId: pageId,
      siteId,
    });
    expect(mocks.saveBuilderRecord).toHaveBeenCalledTimes(1);
    expect(mocks.saveBuilderRecord).toHaveBeenCalledWith(
      expect.objectContaining({
        basePageRevision: snapshot.base,
        expectedRevision: snapshot.revision,
      }),
    );
  });

  it("never returns unavailable, unreadable, wrong-base or obsolete drafts", async () => {
    mocks.readPage.mockResolvedValueOnce(null).mockResolvedValueOnce({ revision: 2 });
    await expect(save()).resolves.toEqual({ error: expect.any(String) });
    await expect(save()).resolves.toEqual({ error: expect.any(String) });
    for (const data of [
      null,
      { ...latest, basePageRevision: 0 },
      { ...latest, revision: snapshot.revision },
      { ...latest, record: { kind: "section" } },
    ]) {
      mocks.readBuilderRecord.mockResolvedValueOnce(data);
      await expect(save()).resolves.toEqual({ error: expect.any(String) });
    }
    mocks.readBuilderRecord.mockRejectedValueOnce(new Error("unreadable"));
    await expect(save()).resolves.toEqual({ error: expect.any(String) });
  });

  it("never loads comparison data on success or an authorization failure", async () => {
    mocks.saveBuilderRecord
      .mockResolvedValueOnce(3)
      .mockRejectedValueOnce(new PageForgePersistenceError("42501"));
    await expect(save()).resolves.toEqual({ revision: 3 });
    await expect(save()).resolves.toEqual({ error: expect.any(String) });
    expect(mocks.readBuilderRecord).not.toHaveBeenCalled();
  });
});
