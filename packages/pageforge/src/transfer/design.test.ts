import { describe, expect, it } from "vitest";

import type { PageForgePageDraft } from "@shared/types/page";

import { pageEditor } from "../pages";
import { instantiatePageForgeTemplate } from "../templates/templates";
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
    },
    {
      id: crypto.randomUUID(),
      kind: "media",
      media: { alt: "Site-only photo", assetId: crypto.randomUUID() },
    },
    { id: crypto.randomUUID(), kind: "video", title: "Private video", youtubeId: "123456789ab" },
  ];
  pageEditor.insertPageSection(page, section);
  const group = page.document.groups[0]!;
  group.slots.push({ id: crypto.randomUUID(), placements: [] });
  group.leftPercent = 63;
  group.pinSlotId = group.slots[0]!.id;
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
  it.each([true, false])(
    "preserves grouped layouts and rekeys internal links (content %s)",
    (content) => {
      const site = fixture();
      const file = createPageForgeTransfer(site, content);
      expect(file.version).toBe(2);
      const raw = JSON.stringify(file);
      expect(raw).not.toContain("binding");
      expect(raw).not.toContain("assetId");
      expect(raw).not.toContain("Site-only photo");
      expect(raw.includes("123456789ab")).toBe(content);
      expect(raw).toContain('"accent":"top"');
      expect(raw).not.toContain("backgroundAssetId");
      expect(raw).not.toContain("Alex Rivera");
      expect(raw.includes("Private copy")).toBe(content);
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
