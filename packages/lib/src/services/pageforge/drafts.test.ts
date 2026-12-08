import { beforeEach, describe, expect, it, vi } from "vitest";

import { AuthAccessError } from "@shared/auth";

import { getPageForgeDrafts } from "./drafts";
import { instantiatePageForgeTemplate } from "./templates";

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

  it("rejects a stale edit before the atomic database write", async () => {
    mocks.from.mockReturnValueOnce(pageQuery()).mockReturnValueOnce(query(null));
    const drafts = await getPageForgeDrafts();

    await expect(drafts.saveEdits(scope, { ...edit, expectedRevision: 1 })).rejects.toMatchObject({
      code: "40001",
    });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });
});
