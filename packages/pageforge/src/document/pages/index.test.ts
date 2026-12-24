import { describe, expect, it, vi } from "vitest";

import { pageForgePageContentSchema, pageForgePageDraftSchema } from "@internal/types/page";

import { id, services } from "../../__mocks__/fixtures";
import {
  readPage,
  renderPage,
  resolveBoundText,
  resolveBuilderTheme,
  serializePage,
} from "./index";

function at<T>(items: T[], index: number) {
  const item = items[index];
  if (!item) throw new Error("Missing test fixture");
  return item;
}

function sample() {
  const placement = (n: number) => ({
    id: id(n),
    presentation: {
      surface: "plain",
      variant: n === 5 ? "composition" : "prose",
      width: "reading",
    },
    sectionId: id(n + 10),
    visible: n !== 4,
  });
  const slot = (n: number, ...items: number[]) => ({ id: id(n), placements: items.map(placement) });
  const groups = [
    { id: id(21), slots: [slot(31, 1)], width: "bleed" },
    { id: id(22), leftPercent: 35, pinSlotId: id(32), slots: [slot(32, 2), slot(33, 3, 4)] },
    { id: id(23), slots: [slot(34, 5)] },
  ];
  const sections = [1, 2, 3, 4, 5].map((n) => ({
    document: { body: String(n), kind: "text", schemaVersion: 1 },
    id: id(n + 10),
  }));
  const page = {
    document: { groups, schemaVersion: 2, title: "About" },
    sections: [...sections.slice(0, 4), { ...services(), id: id(15) }],
  };
  return page;
}
const bindings = {
  group: (_group: unknown, children: string[]) => children.join("|"),
  legacy: () => "legacy",
  original: () => "v1",
  page: (_page: unknown, children: string[]) => children.join("/"),
  section: () => "Services",
  slot: (_slot: unknown, children: string[]) => children.join(","),
};

describe("Page composition", () => {
  it("resolves only specified local values and applies device visibility after validation", () => {
    const parent = { brand: "sand", font: "mono" } as const;
    expect(resolveBuilderTheme(parent, undefined, { font: "serif" })).toEqual({
      brand: "sand",
      font: "serif",
    });
    expect(parent.font).toBe("mono");
    const page = pageForgePageDraftSchema.parse(sample());
    const entry = at(at(at(page.document.groups, 0).slots, 0).placements, 0);
    entry.visibility = { phone: false };
    expect(renderPage(page, bindings, { device: "phone" })).toMatch(/^\//);
    expect(renderPage(page, bindings, { device: "desktop" })).toMatch(/^legacy\//);
    expect(entry.visible).toBe(true);
  });
  it("binds only matching collection projections and keeps the fallback without a match", () => {
    const binding = {
      collection: "news",
      entry: "opening",
      field: "summary",
      kind: "post",
    } as const;
    const collection = {
      entries: [{ slug: "opening", summary: "Saturday", tags: [], title: "New" }],
      kind: "post" as const,
      page: 1,
      slug: "news",
      tags: [],
      title: "News",
      total: 1,
    };
    expect(resolveBoundText(binding, "Default", [collection])).toBe("Saturday");
    const empty = {
      ...collection,
      entries: collection.entries.map((entry) => ({ ...entry, summary: "  " })),
    };
    expect(resolveBoundText(binding, "Default", [empty])).toBe("Default");
    expect(resolveBoundText({ ...binding, kind: "property" }, "Default", [collection])).toBe(
      "Default",
    );
    expect(resolveBoundText(binding, "Default", [{ ...collection, slug: "other" }])).toBe(
      "Default",
    );
    expect(resolveBoundText(binding, "Default", [])).toBe("Default");
  });
  it("round trips mixed layouts, overrides, pinned slots and hidden placements without enabling stored writes", () => {
    const page = sample();
    const draft = pageForgePageDraftSchema.parse(page);
    expect(readPage(serializePage(draft))).toEqual(page);
    expect(pageForgePageContentSchema.safeParse(page).success).toBe(false);
    expect(renderPage(page, bindings)).toBe("legacy/legacy|legacy/Services");
    expect(renderPage(page, bindings, { includeHidden: true })).toBe(
      "legacy/legacy|legacy,legacy/Services",
    );
  });
  it("preserves an edge-to-edge hero and local overrides around a split", () => {
    const draft = pageForgePageDraftSchema.parse(sample());
    const [opening, split, closing] = draft.document.groups;
    const hero = opening?.slots[0]?.placements[0];
    if (!hero || !split || !closing) throw new Error("Missing layout");
    draft.sections[0] = {
      document: { heading: "About", kind: "hero", schemaVersion: 1 },
      id: hero.sectionId,
    };
    hero.presentation = {
      padding: "roomy",
      surface: "plain",
      theme: { mode: "dark" },
      variant: "centered",
      width: "bleed",
    };
    split.gap = "tight";
    closing.width = "bleed";
    expect(readPage(serializePage(draft))).toEqual(draft);
  });
  it("refuses orphan records and duplicated section identities", () => {
    const page = sample();
    page.sections.push({ ...services(), id: id(61) });
    expect(() => readPage(JSON.stringify(page))).toThrow(/Unplaced section/);
    page.sections.push({ ...services(), id: id(61) });
    expect(() => readPage(JSON.stringify(page))).toThrow(/Duplicate section ID/);
  });
  it("rejects disconnected, repeated and incompatible entries before rendering", () => {
    for (const change of [
      { id: id(1) },
      { sectionId: id(11) },
      { sectionId: id(85) },
      { presentation: { surface: "plain", variant: "grid", width: "reading" } },
    ]) {
      const page = sample();
      Object.assign(at(at(at(page.document.groups, 1).slots, 0).placements, 0), change);
      const legacy = vi.fn(bindings.legacy);
      expect(() => renderPage(page, { ...bindings, legacy })).toThrow();
      expect(legacy).not.toHaveBeenCalled();
    }
  });
  it("checks page background eligibility and requires a poster for motion", () => {
    const page = pageForgePageDraftSchema.parse(sample());
    page.document.backgroundAssetId = id(56);
    page.document.backgroundMotion = true;
    const saved = readPage(serializePage(page));
    expect(() => renderPage(saved, bindings)).toThrow("Ineligible page image");
    page.document.backgroundAssetId = undefined;
    expect(() => serializePage(page)).toThrow();
    page.document.backgroundMotion = undefined;
    at(page.document.groups, 0).backgroundMotion = true;
    expect(() => serializePage(page)).toThrow();
  });
  it("checks structural references, layout bounds and future versions", () => {
    for (const change of [
      { pinSlotId: id(31) },
      { id: id(21) },
      { leftPercent: 100 },
      { zoom: 75 },
    ]) {
      const page = sample();
      Object.assign(at(page.document.groups, 1), change);
      expect(() => readPage(JSON.stringify(page))).toThrow();
    }
    const page = sample();
    at(at(page.document.groups, 1).slots, 1).id = id(32);
    expect(() => readPage(JSON.stringify(page))).toThrow();
    expect(() =>
      readPage(
        JSON.stringify({ ...sample(), document: { ...sample().document, schemaVersion: 3 } }),
      ),
    ).toThrow();
  });
  it("checks background, hidden legacy and nested media before calling a renderer", () => {
    const page = pageForgePageDraftSchema.parse(sample());
    at(page.document.groups, 0).backgroundAssetId = id(51);
    const split = at(page.document.groups, 1);
    at(at(split.slots, 1).placements, 1).presentation.variant = "stacked";
    at(page.sections, 3).document = {
      heading: "Hidden",
      image: { alt: "Image", assetId: id(52) },
      kind: "hero",
      schemaVersion: 1,
    };
    const section = at(page.sections, 4).document;
    if (section.kind !== "composition") throw new Error("Missing composition");
    section.cover = { alt: "Cover", assetId: id(53), enabled: false };
    const legacy = vi.fn(bindings.legacy);
    const assets = [id(51), id(52), id(53)];
    for (const missing of assets) {
      expect(() =>
        renderPage(
          page,
          { ...bindings, legacy },
          { resources: { assets: assets.filter((v) => v !== missing) } },
        ),
      ).toThrow();
    }
    expect(legacy).not.toHaveBeenCalled();
    expect(renderPage(page, bindings, { resources: { assets } })).toBe(
      "legacy/legacy|legacy/Services",
    );
  });
  it("rejects oversized JSON before decoding and duplicate descendants across sections", () => {
    expect(() => readPage(" ".repeat(250001) + JSON.stringify(sample()))).toThrow(RangeError);
    const page = pageForgePageDraftSchema.parse(sample());
    at(page.document.groups, 0).slots[0]?.placements.forEach((p) => {
      p.presentation.variant = "composition";
    });
    page.sections[0] = { ...services(), id: id(11) };
    expect(pageForgePageDraftSchema.safeParse(page).success).toBe(false);
  });
  it("retains the original layout reader including v0 text upgrades", () => {
    const page = {
      document: {
        layout: "flow",
        placements: [
          { ...at(at(at(sample().document.groups, 0).slots, 0).placements, 0), region: "main" },
        ],
        schemaVersion: 1,
        title: "Old",
      },
      sections: [{ document: { kind: "text", schemaVersion: 0, text: "old" }, id: id(11) }],
    };
    expect(readPage(JSON.stringify(page)).sections[0]?.document).toMatchObject({
      body: "old",
      schemaVersion: 1,
    });
    expect(renderPage(page, bindings)).toBe("v1");
  });
});
