import { beforeEach, describe, expect, it, vi } from "vitest";

import { pageEditor } from "@shared/pageforge/pages";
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
    drafts.readPage.mockImplementation(async ({ pageId }) => ({
      ...site.pages.find((p) => p.id === pageId),
      revision: 1,
    }));
  });
  it.each([false, true])(
    "exports the active grouped design and site appearance (content %s)",
    async (content) => {
      const original = site.pages[1]!;
      const design = pageEditor.groupOriginal({ ...structuredClone(original), revision: 1 });
      design.document.title = "Private design";
      const section = pageEditor.createStarterSection([], "text");
      section.document.header = { title: "Only in builder" };
      pageEditor.insertPageSection(design, section);
      drafts.readBuilderRecord.mockImplementation(async (key) =>
        key.kind === "site"
          ? { record: { kind: "site", schemaVersion: 1, theme: { mode: "dark" } } }
          : key.recordId === original.id
            ? {
                basePageRevision: 1,
                record: { kind: "page", page: design, schemaVersion: 1 },
                revision: 2,
              }
            : null,
      );
      const response = await (content ? POST : GET)(request(content), context);
      expect(response.status).toBe(200);
      expect(response.headers.get("content-disposition")).toContain("attachment");
      const text = await response.text();
      expect(text.includes("Only in builder")).toBe(content);
      expect(text.includes("Private design")).toBe(content);
      const { draft } = readPageForgeTransfer(text);
      expect(draft).toMatchObject({ builderTheme: { mode: "dark" } });
      expect(draft.pages[1]).toMatchObject({
        design: { document: { schemaVersion: 2 } },
        sections: [],
      });
    },
  );
  it.each([false, true])("rejects stale or missing source pages (content %s)", async (content) => {
    const source = site.pages[0]!;
    const design = pageEditor.groupOriginal({ ...structuredClone(source), revision: 1 });
    drafts.readBuilderRecord.mockImplementation(async (key) =>
      key.recordId === source.id
        ? {
            basePageRevision: 1,
            record: { kind: "page", page: design, schemaVersion: 1 },
            revision: 3,
          }
        : null,
    );
    for (const original of [null, { ...source, revision: 2 }]) {
      drafts.readPage.mockImplementation(async ({ pageId }) =>
        pageId === source.id ? original : site.pages.find((p) => p.id === pageId),
      );
      const response = await (content ? POST : GET)(request(content), context);
      expect(response.status).toBe(409);
      expect(response.headers.has("content-disposition")).toBe(false);
      expect(response.headers.get("cache-control")).toContain("no-store");
    }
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
