import { describe, expect, it } from "vitest";

import { id } from "../../__mocks__/fixtures";
import { readSection, serializeSection } from "../../document/sections/documents";
import { copySection, sectionReferences } from "../../document/sections/identity";
import { createSectionCatalog } from "./catalog";

const asset = { bytes: 42, id: id(1), label: "Studio window", status: "approved" } as const;
const entries = createSectionCatalog([asset, { ...asset, id: id(2), label: "Garden door" }]);
function find(name: string) {
  const section = entries.find((entry) => entry.kind === name)?.draft;
  if (!section) throw new Error(`Missing template ${name}`);
  return section;
}

describe("Section layout variations", () => {
  it("uses the chosen gallery layout with owned media, captions and fresh item IDs", () => {
    for (const [kind, layout] of [
      ["Artwork mosaic", "featured"],
      ["Artwork masonry", "masonry"],
      ["Artwork cards", "cards"],
      ["Artwork carousel", "carousel"],
    ] as const) {
      const section = find(kind);
      expect(section.document.content[0]).toMatchObject({
        images: [
          { alt: "Studio window", assetId: id(1), caption: "Studio window" },
          { alt: "Garden door", assetId: id(2), caption: "Garden door" },
        ],
        kind: "gallery",
        layout,
      });
      const copy = copySection(section, () => crypto.randomUUID());
      const ids = new Set(sectionReferences(section).id);
      expect(sectionReferences(copy).id.some((key) => ids.has(key))).toBe(false);
      expect(sectionReferences(copy).assetId).toEqual([id(1), id(2)]);
    }
  });
  it("starts both inquiry layouts without a destination and preserves an explicitly supplied recipient", () => {
    const inline = find("Inline inquiry");
    const text = inline.document.content[0];
    if (text?.kind !== "text") throw new Error("Missing inline inquiry");
    expect(text.inquiry).toEqual({});
    const split = find("Project inquiry");
    expect(split.document.content[0]).toMatchObject({
      children: [{ kind: "text" }, { inquiry: {}, kind: "text" }],
      kind: "group",
      layout: "split",
    });
    text.inquiry = { recipient: "studio@example.test" };
    expect(readSection(serializeSection(inline)).document.content[0]).toMatchObject({
      inquiry: text.inquiry,
    });
    expect(serializeSection(split)).not.toContain("studio@example.test");
  });
  it("keeps app templates independent of visitor identity and private actions", () => {
    for (const name of [
      "Task grid",
      "Compact agenda",
      "Training and meals",
      "Working set",
      "Compact job index",
      "Visitor conversation",
      "Visitor welcome",
      "Inline basket",
      "Basket and payment",
      "Availability and booking",
    ]) {
      const template = find(name);
      expect(template.document.header?.description, name).toMatch(/sample|example/i);
      expect(serializeSection(template), name).not.toMatch(
        /"(accountId|destination|binding|collectionId|email|recipient|url|youtubeId|assetId|userId|token)":/,
      );
    }
    expect(find("Two-day schedule").document.content[0]).toMatchObject({
      items: [{ question: "Day 1" }, { question: "Day 2" }],
      kind: "faq",
      layout: "tabs",
    });
    expect(serializeSection(find("Two-day schedule"))).toContain("Europe/Madrid");
  });
});
