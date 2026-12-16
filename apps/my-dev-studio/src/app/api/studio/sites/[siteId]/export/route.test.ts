import { beforeEach, describe, expect, it, vi } from "vitest";

import { instantiatePageForgeTemplate } from "@shared/pageforge/templates";
import { readPageForgeTransfer } from "@shared/pageforge/transfer";

import { GET, POST } from "./route";

const drafts = vi.hoisted(() => ({
  listPages: vi.fn(),
  readBuilderRecord: vi.fn(),
  readPage: vi.fn(),
  readSite: vi.fn(),
}));
vi.mock("@/features/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => drafts,
}));
vi.mock("@shared/auth", () => ({
  sameOrigin: (r: Request) => r.headers.get("origin") === "https://studio.test",
}));
const siteId = "11111111-1111-4111-8111-111111111111";
const site = instantiatePageForgeTemplate({
  choices: ["intro", "contact"],
  home: "intro",
  key: "portfolio@1",
  title: "Test studio",
});
const context = { params: Promise.resolve({ siteId }) };
function request(content: boolean, origin = "https://studio.test", confirm = "yes") {
  return new Request("https://studio.test/export", {
    body: content ? new URLSearchParams({ includeContent: confirm }) : undefined,
    headers: { origin },
    method: content ? "POST" : "GET",
  });
}
describe("owner site exports", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    drafts.readBuilderRecord.mockResolvedValue(null);
    drafts.readSite.mockResolvedValue(site);
    drafts.listPages.mockResolvedValue(site.pages);
    drafts.readPage.mockImplementation(async ({ pageId }) =>
      site.pages.find((p) => p.id === pageId),
    );
  });
  it.each([false, true])(
    "rejects a mixed site even for a stale snapshot (content %s)",
    async (content) => {
      const recordId = site.pages[1]?.id;
      drafts.readBuilderRecord.mockImplementation(async (key) =>
        key.recordId === recordId ? { basePageRevision: 1, revision: 2 } : null,
      );
      const response = await (content ? POST : GET)(request(content), context);
      expect(response.status).toBe(409);
      expect(response.headers.has("content-disposition")).toBe(false);
      expect(response.headers.get("cache-control")).toContain("no-store");
      expect((await response.json()).error).toMatch(/Page Builder/);
      expect(drafts.readBuilderRecord).toHaveBeenCalledWith({ kind: "page", recordId, siteId });
    },
  );
  it("rejects saved site settings", async () => {
    drafts.readBuilderRecord.mockImplementation(async (key) =>
      key.kind === "site" && key.recordId === siteId ? { revision: 1 } : null,
    );
    expect((await GET(request(false), context)).status).toBe(409);
  });
  it("fails closed on unreadable designs", async () => {
    drafts.readBuilderRecord.mockRejectedValue(new Error("private diagnostic"));
    const response = await GET(request(false), context);
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain("private diagnostic");
  });
  it.each([false, true])("preserves portable exports (content %s)", async (content) => {
    const response = await (content ? POST : GET)(request(content), context);
    expect(response.status).toBe(200);
    const text = await response.text();
    expect(JSON.parse(text).includesContent).toBe(content);
    expect(readPageForgeTransfer(text).draft.pages).toHaveLength(2);
  });
  it("checks origin and confirmation before reading private data", async () => {
    expect((await POST(request(true, "https://other.test"), context)).status).toBe(403);
    expect((await POST(request(true, undefined, "no"), context)).status).toBe(400);
    expect(drafts.readSite).not.toHaveBeenCalled();
  });
});
