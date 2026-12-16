import { beforeEach, describe, expect, it, vi } from "vitest";

import { AuthAccessError } from "@shared/auth";
import { instantiatePageForgeTemplate } from "@shared/pageforge/templates";
import type { PageForgeBuilderRecord } from "@shared/types/page";

import { getPageForgeDrafts } from "./drafts";

const mocks = vi.hoisted(() => ({
  from: vi.fn(),
  getUser: vi.fn(),
  rpc: vi.fn(),
}));

vi.mock("../../db/clients/server", () => ({
  createClient: async () => ({
    auth: { getUser: mocks.getUser },
    from: mocks.from,
    rpc: mocks.rpc,
  }),
}));

const template = instantiatePageForgeTemplate({
  choices: ["intro"],
  home: "intro",
  key: "product-launch@1",
  title: "Synthetic site",
});
const page = template.pages[0]!;
const scope = { pageId: page.id, siteId: "site" };
const edit = {
  expectedRevision: 2,
  operations: [{ layout: "flow", relocateAside: true, type: "layout" } as const],
  requestId: "10000000-0000-4000-8000-000000000003",
};

function query<T>(data: T) {
  return {
    eq: vi.fn().mockReturnThis(),
    is: vi.fn().mockReturnThis(),
    maybeSingle: vi.fn().mockResolvedValue({ data, error: null }),
    select: vi.fn().mockReturnThis(),
  };
}

function pageQuery() {
  return query({
    document: page.document,
    revision: 2,
    site_sections: page.sections,
    slug: page.slug,
  });
}

describe("PageForge draft service", () => {
  it("validates private builder records on both sides of the owner RPC", async () => {
    const service = await getPageForgeDrafts();
    const key = { recordId: page.id, siteId: "10000000-0000-4000-8000-000000000022" };
    const record: PageForgeBuilderRecord = {
      kind: "page",
      page: { document: { groups: [], schemaVersion: 2, title: "Sample" }, sections: [] },
      schemaVersion: 1,
    };
    const input = { ...key, basePageRevision: 1, expectedRevision: 0, record };
    await expect(service.saveBuilderRecord({ ...input, basePageRevision: null })).rejects.toThrow();
    expect(mocks.rpc).not.toHaveBeenCalled();
    mocks.rpc.mockResolvedValueOnce({ data: 1, error: null });
    expect(await service.saveBuilderRecord(input)).toBe(1);
    expect(mocks.rpc).toHaveBeenCalledWith("pageforge_save_builder_record", {
      base_page_revision: 1,
      expected_revision: 0,
      payload: record,
      target_id: page.id,
      target_site: key.siteId,
    });
    mocks.rpc.mockResolvedValueOnce({
      data: { basePageRevision: 1, record: { ...record, schemaVersion: 9 }, revision: 1 },
      error: null,
    });
    await expect(service.readBuilderRecord({ ...key, kind: "page" })).rejects.toThrow();
  });
  it("refuses to overwrite a newer stored design even with its revision", async () => {
    const service = await getPageForgeDrafts();
    const key = { recordId: page.id, siteId: "10000000-0000-4000-8000-000000000022" };
    const record: PageForgeBuilderRecord = {
      kind: "page",
      page: { document: { groups: [], schemaVersion: 2, title: "Sample" }, sections: [] },
      schemaVersion: 1,
    };
    mocks.rpc.mockResolvedValueOnce({
      data: { basePageRevision: 1, record: { ...record, schemaVersion: 3 }, revision: 4 },
      error: null,
    });
    await expect(
      service.saveBuilderRecord({ ...key, basePageRevision: 1, expectedRevision: 4, record }),
    ).rejects.toThrow();
    expect(mocks.rpc.mock.calls.map(([name]) => name)).toEqual(["pageforge_read_builder_record"]);
  });
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "2026-01-01T00:00:00Z", id: "owner" } },
      error: null,
    });
  });

  it("rejects an unconfirmed session before reading or writing a draft", async () => {
    mocks.getUser.mockResolvedValueOnce({ data: { user: { id: "owner" } }, error: null });
    await expect(getPageForgeDrafts()).rejects.toBeInstanceOf(AuthAccessError);
    expect(mocks.from).not.toHaveBeenCalled();
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("reads grouped previews with owner and archive filters while keeping v1 edits closed", async () => {
    const document = { groups: [], schemaVersion: 2, title: "Grouped" };
    const row = { document, revision: 7, site_sections: [], slug: "about" };
    const current = query(row);
    mocks.from
      .mockReturnValueOnce(current)
      .mockReturnValueOnce(query(row))
      .mockReturnValueOnce(query(null));
    const drafts = await getPageForgeDrafts();
    await expect(drafts.readPreview(scope)).resolves.toEqual({
      content: { document, sections: [] },
      revision: 7,
      slug: "about",
    });
    expect(current.eq).toHaveBeenCalledWith("owner_id", "owner");
    expect(current.eq).toHaveBeenCalledWith("site_id", scope.siteId);
    expect(current.eq).toHaveBeenCalledWith("id", scope.pageId);
    expect(current.is).toHaveBeenCalledWith("archived_at", null);
    expect(current.is).toHaveBeenCalledWith("sites.archived_at", null);
    await expect(drafts.saveEdits(scope, edit)).rejects.toThrow();
    await expect(drafts.readPreview(scope)).resolves.toBeNull();
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("lists legacy and grouped titles but rejects unknown page formats", async () => {
    const list = (version: number) => ({
      ...query(null),
      is: vi.fn().mockResolvedValue({
        data: [
          page,
          {
            document: { groups: [], schemaVersion: version, title: "Grouped" },
            id: "new",
            slug: "grouped",
          },
        ],
        error: null,
      }),
      order: vi.fn().mockReturnThis(),
    });
    mocks.from.mockReturnValueOnce(list(2)).mockReturnValueOnce(list(3));
    const drafts = await getPageForgeDrafts();
    await expect(drafts.listPages(scope.siteId)).resolves.toMatchObject([
      { title: page.document.title },
      { title: "Grouped" },
    ]);
    await expect(drafts.listPages(scope.siteId)).rejects.toThrow();
  });

  it("uses the verified owner for both draft reads and revision retries", async () => {
    const current = pageQuery();
    const saved = query({ request: { operations: edit.operations }, revision: 3 });
    mocks.from.mockReturnValueOnce(current).mockReturnValueOnce(saved);
    const drafts = await getPageForgeDrafts();

    await expect(drafts.saveEdits(scope, edit)).resolves.toEqual({ revision: 3 });
    expect(current.eq).toHaveBeenCalledWith("owner_id", "owner");
    expect(saved.eq).toHaveBeenCalledWith("owner_id", "owner");
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("marks companion writes for the database guard and replays the same request safely", async () => {
    const request = { operations: edit.operations, source: "companion" };
    mocks.from
      .mockReturnValueOnce(pageQuery())
      .mockReturnValueOnce(query(null))
      .mockReturnValueOnce(pageQuery())
      .mockReturnValueOnce(query({ request, revision: 3 }));
    mocks.rpc.mockResolvedValueOnce({ data: { revision: 3 }, error: null });
    const drafts = await getPageForgeDrafts();

    await expect(drafts.saveEdits(scope, edit, "companion")).resolves.toEqual({ revision: 3 });
    expect(mocks.rpc).toHaveBeenCalledWith(
      "save_site_page",
      expect.objectContaining({ edit_request: request, expected_revision: 2 }),
    );
    await expect(drafts.saveEdits(scope, edit, "companion")).resolves.toEqual({ revision: 3 });
    expect(mocks.rpc).toHaveBeenCalledTimes(1);
  });

  it("rejects a stale edit before the atomic database write", async () => {
    mocks.from.mockReturnValueOnce(pageQuery()).mockReturnValueOnce(query(null));
    const drafts = await getPageForgeDrafts();

    await expect(drafts.saveEdits(scope, { ...edit, expectedRevision: 1 })).rejects.toMatchObject({
      code: "40001",
    });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
});
