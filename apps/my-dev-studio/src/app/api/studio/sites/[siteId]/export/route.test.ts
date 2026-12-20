import { beforeEach, describe, expect, it, vi } from "vitest";

import { pageEditor } from "@internal/pageforge/pages";
import { instantiatePageForgeTemplate } from "@internal/pageforge/templates";
import { readPageForgeTransfer } from "@internal/pageforge/transfer";

import { GET, POST } from "./route";

const resources = vi.hoisted(() => ({
  list: vi.fn(),
  listAssets: vi.fn(),
  readDraftAsset: vi.fn(),
}));
vi.mock("@internal/lib/services/pageforge-collections", () => ({
  getPageForgeCollections: async () => resources,
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => resources,
}));
const drafts = vi.hoisted(() => ({
  listPages: vi.fn(),
  readBuilderRecord: vi.fn(),
  readPage: vi.fn(),
  readSite: vi.fn(),
}));
vi.mock("@/features/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: async () => drafts,
}));
vi.mock("@mydevstudio/services/auth", () => ({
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
    resources.list.mockResolvedValue([]);
    resources.listAssets.mockResolvedValue([]);
    drafts.readBuilderRecord.mockResolvedValue(null);
    drafts.readSite.mockResolvedValue(site);
    drafts.listPages.mockResolvedValue(site.pages);
    drafts.readPage.mockImplementation(async ({ pageId }) => ({
      ...site.pages.find((p) => p.id === pageId),
      revision: 1,
    }));
  });
  it("only bundles referenced images and all authored collections on confirmed POST", async () => {
    const page = site.pages[0]!;
    const design = pageEditor.groupOriginal({ ...structuredClone(page), revision: 1 });
    const id = crypto.randomUUID();
    design.document.groups[0]!.backgroundAssetId = id;
    const section = pageEditor.createStarterSection([], "text");
    section.document.content = [
      {
        binding: { collection: "journal", entry: "summer", field: "title", kind: "post" },
        body: "Fallback",
        id: crypto.randomUUID(),
        kind: "text",
      },
      { id: crypto.randomUUID(), kind: "media", media: { alt: "Coast", assetId: id } },
    ];
    pageEditor.insertPageSection(design, section);
    drafts.readBuilderRecord.mockImplementation(async (key) =>
      key.recordId === page.id
        ? {
            basePageRevision: 1,
            record: { kind: "page", page: design, schemaVersion: 1 },
            revision: 2,
          }
        : null,
    );
    const png =
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
    resources.list.mockResolvedValue([
      {
        entries: [
          {
            body: "Private entry",
            revision: 3,
            slug: "summer",
            status: "draft",
            summary: "Trip",
            tags: [],
            title: "Summer",
          },
        ],
        kind: "post",
        pageIds: [page.id],
        revision: 4,
        slug: "journal",
        title: "Journal",
      },
    ]);
    resources.listAssets.mockResolvedValue([
      { bytes: 68, id, label: "Sunset", status: "approved" },
      { bytes: 68, id: crypto.randomUUID(), label: "Unused", status: "pending" },
    ]);
    resources.readDraftAsset.mockResolvedValue(`${png.slice(0, 76)}\n${png.slice(76)}`);
    const config = await GET(request(false), context);
    expect(await config.text()).not.toMatch(/Sunset|Private entry|binding|iVBOR/);
    expect(resources.list).not.toHaveBeenCalled();
    expect(resources.listAssets).not.toHaveBeenCalled();
    const response = await POST(request(true), context);
    const raw = await response.text();
    expect(response.status).toBe(200);
    expect(resources.list).toHaveBeenCalledWith(siteId);
    expect(resources.readDraftAsset).toHaveBeenCalledExactlyOnceWith(siteId, id);
    expect(raw).not.toContain(id);
    expect(raw).not.toMatch(/approved|Unused|revision/);
    const { draft } = readPageForgeTransfer(raw);
    expect(draft.resources?.assets).toMatchObject([{ label: "Sunset", png }]);
    expect(draft.resources?.collections).toMatchObject([
      { entries: [{ body: "Private entry", status: "draft" }], pageIds: [draft.pages[0]?.id] },
    ]);
    expect(draft.pages[0]?.design?.document.groups[0]?.backgroundAssetId).toBe(
      draft.resources?.assets[0]?.id,
    );
    resources.readDraftAsset.mockResolvedValue(null);
    expect((await POST(request(true), context)).status).toBe(409);
    resources.listAssets.mockResolvedValue([{ bytes: 68, id, label: "Sunset", status: "revoked" }]);
    expect((await POST(request(true), context)).status).toBe(409);
    resources.listAssets.mockResolvedValue([
      { bytes: 3000000, id, label: "Sunset", status: "pending" },
    ]);
    expect((await POST(request(true), context)).status).toBe(413);
    expect(resources.readDraftAsset).toHaveBeenCalledTimes(2);
  });
  it("omits archived page links while keeping active links and unbound collections", async () => {
    const archived = crypto.randomUUID();
    const entry = {
      body: "Travel notes",
      slug: "summer",
      status: "draft",
      summary: "Trip",
      tags: [],
      title: "Summer",
    };
    const journal = {
      entries: [{ ...entry, revision: 3 }],
      kind: "post",
      revision: 2,
      slug: "journal",
      title: "Journal",
    };
    resources.list.mockResolvedValue([
      { ...journal, pageIds: [archived, site.pages[1]!.id] },
      { ...journal, pageIds: [archived], slug: "archive", title: "Archive" },
    ]);

    const response = await POST(request(true), context);
    expect(response.status).toBe(200);
    const raw = await response.text();
    expect(raw).not.toContain(archived);
    const { draft } = readPageForgeTransfer(raw);
    expect(draft.resources?.collections).toMatchObject([
      { entries: [entry], pageIds: [draft.pages[1]!.id], slug: "journal" },
      { entries: [entry], pageIds: [], slug: "archive" },
    ]);
  });
  it("keeps product and property drafts without a design or image", async () => {
    const entry = {
      availability: "inquiry",
      body: "Details",
      price: { amount: 26, currency: "EUR" },
      revision: 5,
      slug: "summer",
      status: "withdrawn",
      summary: "Trip",
      tags: [],
      title: "Summer",
    };
    resources.list.mockResolvedValue([
      {
        entries: [entry],
        kind: "product",
        pageIds: [],
        revision: 2,
        slug: "books",
        title: "Books",
      },
      {
        entries: [{ ...entry, location: "Beach" }],
        kind: "property",
        pageIds: [],
        revision: 2,
        slug: "places",
        title: "Places",
      },
    ]);
    const result = await POST(request(true), context);
    expect(result.status).toBe(200);
    const raw = await result.text();
    expect(raw).not.toContain("revision");
    const { draft } = readPageForgeTransfer(raw);
    expect(draft.resources?.collections).toMatchObject([
      { entries: [{ price: entry.price, status: "withdrawn" }], kind: "product" },
      { entries: [{ availability: "inquiry", location: "Beach" }], kind: "property" },
    ]);
    expect(resources.listAssets).not.toHaveBeenCalled();
  });
  it("refuses a stale design binding even when the last collection disappeared", async () => {
    const page = site.pages[0]!;
    const design = pageEditor.groupOriginal({ ...structuredClone(page), revision: 1 });
    const section = pageEditor.createStarterSection([], "text");
    section.document.content = [
      {
        binding: { collection: "removed", entry: "summer", field: "title", kind: "post" },
        body: "Fallback",
        id: crypto.randomUUID(),
        kind: "text",
      },
    ];
    pageEditor.insertPageSection(design, section);
    drafts.readBuilderRecord.mockImplementation(async (key) =>
      key.recordId === page.id
        ? {
            basePageRevision: 1,
            record: { kind: "page", page: design, schemaVersion: 1 },
            revision: 2,
          }
        : null,
    );
    expect((await POST(request(true), context)).status).toBe(503);
  });
  it("never downgrades a failed collection read to an incomplete download", async () => {
    resources.list.mockRejectedValue(new Error("Unavailable"));
    expect((await POST(request(true), context)).status).toBe(503);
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
