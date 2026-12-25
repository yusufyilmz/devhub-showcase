import { describe, expect, it } from "vitest";

import { pageForgeBuilderRecordSchema } from "./builder";
import { pageForgeSectionThemeSchema } from "./section-presentation";

const id = "10000000-0000-4000-8000-000000000001";
const tag = { key: "case-study", source: "custom", version: 2 };
const theme = {
  animation: "smooth",
  brand: "copper",
  container: "small",
  "effect-beam-width": "2px",
  "effect-intensity": "subtle",
  font: "serif",
  "font-size": "xl",
  gradient: "vivid",
  "portfolio-theme": "ink",
  shadow: "soft",
  spacing: "compact",
  surface: "filled",
  theme: "restaurant",
};
const binding = { collection: "journal", entry: "summer", field: "summary", kind: "post" };
const text = { binding, body: "Fallback", id, kind: "text", theme };
const group = {
  children: [text],
  id: "10000000-0000-4000-8000-000000000002",
  kind: "group",
  layout: "grid",
  smallScreens: "stack",
  theme,
};
const section = {
  document: { content: [group], kind: "composition", schemaVersion: 2, sectionType: tag },
  id: "10000000-0000-4000-8000-000000000003",
};
const page = {
  document: { groups: [], pageType: tag, schemaVersion: 2, theme, title: "About" },
  sections: [],
};

describe("PageForge builder records", () => {
  it("round-trips optional hero layouts without allowing arbitrary CSS or changing older pages", () => {
    const record = (
      height: unknown,
      surface = "gradient",
      heading = "hero",
      header = "compact",
    ) => ({
      kind: "page",
      page: {
        ...page,
        document: {
          ...page.document,
          groups: [
            {
              id,
              minHeight: height,
              slots: [{ id: group.id, placements: [] }],
              surface,
              width: "bleed",
            },
          ],
          header,
          heading,
        },
      },
      schemaVersion: 1,
    });
    const older = { kind: "page", page, schemaVersion: 1 };
    for (const value of [
      older,
      record("half"),
      record("full"),
      record(480, "plain", "page", "standard"),
    ])
      expect(pageForgeBuilderRecordSchema.parse(JSON.parse(JSON.stringify(value)))).toEqual(value);
    for (const invalid of [
      record("75vh"),
      record(500, "url(x)"),
      record(500, "plain", "none"),
      record("full", "muted", "hero", "fixed"),
    ])
      expect(pageForgeBuilderRecordSchema.safeParse(invalid).success).toBe(false);
  });

  it("binds a card title independently and only to a collection title", () => {
    const record = (source: unknown) => ({
      kind: "section-template",
      name: "Latest article",
      schemaVersion: 1,
      section: {
        ...section,
        document: {
          ...section.document,
          content: [
            {
              binding,
              body: "Coming soon",
              id,
              kind: "card",
              title: "News",
              titleSource: { binding: source },
            },
          ],
        },
      },
    });
    const title = { ...binding, field: "title" };
    expect(pageForgeBuilderRecordSchema.parse(record(title))).toEqual(record(title));
    for (const invalid of [
      binding,
      { ...title, field: "price" },
      { ...title, siteId: id },
      "{{private.title}}",
    ]) {
      expect(pageForgeBuilderRecordSchema.safeParse(record(invalid)).success).toBe(false);
    }
  });
  it("preserves bounded row heights and section split sizes across JSON saves", () => {
    const row = { id, minHeight: 420, slots: [{ id: group.id, placements: [] }] };
    const saved = {
      kind: "page",
      page: { ...page, document: { ...page.document, groups: [row] } },
      schemaVersion: 1,
    };
    expect(pageForgeBuilderRecordSchema.parse(saved)).toEqual(saved);
    row.minHeight = 2001;
    expect(pageForgeBuilderRecordSchema.safeParse(saved).success).toBe(false);
    const split = {
      ...group,
      children: [
        { ...text, minHeight: 165 },
        { ...text, id: "10000000-0000-4000-8000-000000000004" },
      ],
      leftPercent: 65,
    };
    const template = {
      kind: "section-template",
      name: "Pair",
      schemaVersion: 1,
      section: { ...section, document: { ...section.document, content: [split] } },
    };
    expect(pageForgeBuilderRecordSchema.parse(template)).toEqual(template);
    split.leftPercent = 100;
    expect(pageForgeBuilderRecordSchema.safeParse(template).success).toBe(false);
  });
  it("keeps labels separate from explicit built-in, versioned or absent metadata", () => {
    for (const metadata of [undefined, tag, { key: "about", source: "built-in", version: 1 }]) {
      const record = JSON.parse(
        JSON.stringify({
          kind: "page",
          page: {
            ...page,
            document: { ...page.document, pageType: metadata, title: "Case study" },
          },
          schemaVersion: 1,
        }),
      );
      expect(pageForgeBuilderRecordSchema.parse(record)).toEqual(record);
    }
  });
  it("round trips site defaults, pages, custom types, presets and bound blocks", () => {
    for (const record of [
      { kind: "site", theme },
      { kind: "page", page },
      { kind: "page-template", name: "Journal", page },
      { kind: "section-template", name: "Reading", section },
      { kind: "group-template", name: "Highlights", section },
    ]) {
      const saved = { ...record, schemaVersion: 1 };
      expect(pageForgeBuilderRecordSchema.parse(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
    }
  });
  it("rejects foreign shapes, invalid bindings and nested sections", () => {
    for (const node of [
      section,
      { ...text, binding: { ...binding, field: "email" } },
      { ...text, theme: { surface: "url()" } },
      { ...text, theme: { "effect-beam-width": "30px" } },
      { ...text, binding: { ...binding, entry: "../private" } },
    ]) {
      const invalid = { ...section, document: { ...section.document, content: [node] } };
      expect(
        pageForgeBuilderRecordSchema.safeParse({
          kind: "section-template",
          name: "Bad",
          schemaVersion: 1,
          section: invalid,
        }).success,
      ).toBe(false);
    }
    expect(
      pageForgeBuilderRecordSchema.safeParse({
        kind: "group-template",
        name: "Bad",
        schemaVersion: 1,
        section: { ...section, document: { ...section.document, content: [text] } },
      }).success,
    ).toBe(false);
    expect(
      pageForgeBuilderRecordSchema.safeParse({ kind: "page", page, schemaVersion: 2 }).success,
    ).toBe(false);
  });
});

describe("section theme from a saved page", () => {
  it("still reads retired setting names", () => {
    const saved = { animation: "elastic", radius: "circle" };
    expect(pageForgeSectionThemeSchema.parse(saved)).toEqual(saved);
    expect(pageForgeSectionThemeSchema.safeParse({ radius: "huge" }).success).toBe(false);
  });
});
