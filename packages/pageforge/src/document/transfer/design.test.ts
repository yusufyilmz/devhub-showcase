import { describe, expect, it } from "vitest";

import type { PageForgePageDraft } from "@internal/types/page";

import { instantiatePageForgeTemplate } from "../../catalog/templates/templates";
import { pageEditor } from "../pages";
import { clonePageForgeDraft, createPageForgeTransfer, readPageForgeTransfer } from "./transfer";

function fixture() {
  const site = instantiatePageForgeTemplate({
    choices: ["intro", "contact"],
    home: "intro",
    key: "portfolio@1",
    title: "Private studio",
  });
  const target = site.pages[1]!.id;
  const page: PageForgePageDraft = {
    document: { groups: [], schemaVersion: 2, theme: { mode: "dark" }, title: "Private page" },
    sections: [],
  };
  const section = pageEditor.createStarterSection([], "text");
  const nodeId = crypto.randomUUID();
  section.document.header = { accent: "Private accent", title: "Private title" };
  section.document.content = [
    {
      binding: { collection: "private", entry: "secret", field: "title", kind: "post" },
      body: "Private copy",
      id: nodeId,
      inquiry: { recipient: "private-contact@example.test" },
      kind: "text",
    },
    {
      id: crypto.randomUUID(),
      items: [
        {
          destination: { pageId: target, type: "page" },
          id: crypto.randomUUID(),
          label: "Private link",
        },
        { destination: { nodeId, type: "node" }, id: crypto.randomUUID(), label: "Private jump" },
        {
          destination: { type: "external", url: "https://private.example/" },
          id: crypto.randomUUID(),
          label: "Private external",
        },
      ],
      kind: "links",
    },
    {
      card: { accent: "top" },
      id: crypto.randomUUID(),
      kind: "card",
      media: { alt: "Site-only photo", assetId: crypto.randomUUID() },
      title: "Private card",
      titleSource: {
        binding: { collection: "private", entry: "published", field: "title", kind: "post" },
      },
    },
    {
      id: crypto.randomUUID(),
      kind: "media",
      media: { alt: "Site-only photo", assetId: crypto.randomUUID() },
    },
    { id: crypto.randomUUID(), kind: "video", title: "Private video", youtubeId: "123456789ab" },
    {
      details: ["Private service detail"],
      id: crypto.randomUUID(),
      item: { title: "Private service" },
      kind: "service",
    },
  ];
  pageEditor.insertPageSection(page, section);
  const group = page.document.groups[0]!;
  group.slots.push({ id: crypto.randomUUID(), placements: [] });
  group.leftPercent = 63;
  group.pinSlotId = group.slots[0]!.id;
  group.backgroundMotion = true;
  group.backgroundCrop = "cover";
  group.backgroundAssetId = crypto.randomUUID();
  return {
    ...site,
    builderTheme: { mode: "light" as const },
    pages: site.pages.map((p, i) => (i === 0 ? { ...p, design: page } : p)),
    settings: {
      ...site.settings,
      translations: [{ locale: "tr" as const, pageId: target, sourcePageId: site.pages[0]!.id }],
    },
  };
}

describe("portable page designs", () => {
  it("preserves motion settings on same-site template copies", () => {
    const site = fixture();
    const page = site.pages[0];
    if (!page || !("design" in page)) throw new Error("Missing design");
    const links = new Map(site.pages.map((item) => [item.id, item.id]));
    const copy = pageEditor.copyTemplatePage(page.design, links);
    expect(copy.document.groups[0]).toMatchObject({
      backgroundAssetId: page.design.document.groups[0]?.backgroundAssetId,
      backgroundCrop: "cover",
      backgroundMotion: true,
    });
  });
  it.each([true, false])(
    "preserves grouped layouts and rekeys internal links (content %s)",
    (content) => {
      const site = fixture();
      const file = createPageForgeTransfer(site, content);
      expect(file.version).toBe(2);
      const raw = JSON.stringify(file);
      expect(raw).not.toContain("binding");
      expect(raw).not.toContain("titleSource");
      expect(raw).not.toContain("assetId");
      expect(raw).not.toContain("Site-only photo");
      expect(raw.includes("123456789ab")).toBe(content);
      expect(raw).toContain('"accent":"top"');
      expect(raw).not.toContain("backgroundMotion");
      expect(raw).not.toContain("backgroundAssetId");
      expect(raw).not.toContain("Alex Rivera");
      expect(raw.includes("Private copy")).toBe(content);
      expect(raw.includes("private-contact@example.test")).toBe(content);
      expect(raw).toContain('"inquiry"');
      expect(raw.includes("Private service detail")).toBe(content);
      if (!content) expect(raw.toLowerCase()).not.toContain("private");
      const copy = clonePageForgeDraft(readPageForgeTransfer(raw).draft);
      const page = copy.pages[0]!.design!;
      const group = page.document.groups[0]!;
      expect(group.leftPercent).toBe(63);
      expect(group.pinSlotId).toBe(group.slots[0]?.id);
      expect(copy.settings.translations?.[0]).toMatchObject({
        pageId: copy.pages[1]?.id,
        sourcePageId: copy.pages[0]?.id,
      });
      const doc = page.sections[0]!.document;
      if (doc.kind !== "composition") throw new Error();
      expect(doc.content[1]).toMatchObject({
        items: [
          { destination: { pageId: copy.pages[1]?.id } },
          { destination: { nodeId: doc.content[0]?.id } },
          { destination: { type: "external" } },
        ],
      });
      expect(createPageForgeTransfer(copy, content)).toEqual(file);
    },
  );
  it("refuses a design pointing outside its site", () => {
    const file = createPageForgeTransfer(fixture(), true);
    const raw = JSON.stringify(file).replace(
      `"pageId":"${file.site.pages[1]?.id}"`,
      `"pageId":"${crypto.randomUUID()}"`,
    );
    expect(() => readPageForgeTransfer(raw)).toThrow();
  });
});

const png =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
function bundle() {
  const site = fixture();
  const id = crypto.randomUUID();
  const page = site.pages[0]!;
  if (!("design" in page)) throw new Error();
  page.design.document.groups[0]!.backgroundAssetId = id;
  const section = page.design.sections[0]!.document;
  if (section.kind !== "composition") throw new Error();
  for (const node of section.content)
    if (node.kind === "card" || node.kind === "media")
      node.media = { alt: "Portrait", assetId: id };
  return {
    ...site,
    resources: {
      assets: [{ id, label: "Portrait", png }],
      collections: [
        {
          entries: (["draft", "published", "withdrawn"] as const).map((status, i) => ({
            body: "Confidential",
            byline: "Writer",
            slug: i ? status : "secret",
            status,
            summary: "Draft",
            tags: ["notes"],
            title: "Memo",
          })),
          kind: "post" as const,
          pageIds: [page.id],
          slug: "private",
          title: "Private journal",
        },
      ],
    },
  };
}

describe("portable site resources", () => {
  it("keeps shared media, collections, statuses and links under fresh local IDs", () => {
    const site = bundle();
    const file = createPageForgeTransfer(site, true);
    expect(file.version).toBe(3);
    const raw = JSON.stringify(file);
    expect(raw).not.toContain(site.resources.assets[0]!.id);
    const copy = clonePageForgeDraft(readPageForgeTransfer(raw).draft);
    const asset = copy.resources!.assets[0]!;
    expect(asset.png).toBe(png);
    expect(raw).not.toContain(asset.id);
    expect(copy.resources!.collections).toEqual([
      { ...site.resources.collections[0], pageIds: [copy.pages[0]!.id] },
    ]);
    const design = copy.pages[0]!.design!;
    expect(design.document.groups[0]!.backgroundMotion).toBeUndefined();
    expect(design.document.groups[0]!.backgroundAssetId).toBe(asset.id);
    expect(JSON.stringify(design.sections).split(asset.id)).toHaveLength(3);
    expect(JSON.stringify(design.sections)).toContain('"collection":"private"');
    const card = design.sections[0]?.document;
    if (card?.kind !== "composition") throw new Error("Missing section");
    expect(card.content[2]).toMatchObject({
      titleSource: { binding: { collection: "private", entry: "published", field: "title" } },
    });
    expect(createPageForgeTransfer(copy, true)).toEqual(file);
  });
  it("rejects a missing card title reference even if the body source is available", () => {
    const site = bundle();
    site.resources.collections[0]!.entries.splice(1, 1);
    expect(() => createPageForgeTransfer(site, true)).toThrow(/Missing linked collection entry/);
  });
  it("omits all private resources from configuration", () => {
    const file = createPageForgeTransfer(bundle(), false);
    expect(file.version).toBe(2);
    expect(JSON.stringify(file)).not.toMatch(
      /iVBOR|Portrait|private|Confidential|resources|binding/i,
    );
  });
  it.each(["asset", "duplicate", "page", "entry", "kind", "png", "unused"])(
    "fails closed on invalid %s",
    (problem) => {
      const site = bundle();
      const { assets, collections } = site.resources;
      if (problem === "asset") assets.pop();
      if (problem === "duplicate") assets.push(assets[0]!);
      if (problem === "unused") assets.push({ ...assets[0]!, id: crypto.randomUUID() });
      if (problem === "page") collections[0]!.pageIds = [];
      if (problem === "entry") collections[0]!.entries.shift();
      if (problem === "kind") Object.assign(collections[0]!, { kind: "property" });
      if (problem === "png") assets[0]!.png = "invalid";
      expect(() => createPageForgeTransfer(site, true)).toThrow();
    },
  );
});
