import { describe, expect, it } from "vitest";

import { pageForgeLayouts } from "@internal/types";

import {
  instantiatePageForgeTemplate,
  pageForgeStarters,
  pageForgeTemplateKey,
} from "../../catalog/templates/templates";
import { clonePageForgeDraft, createPageForgeTransfer, readPageForgeTransfer } from "./transfer";

const example = () =>
  instantiatePageForgeTemplate({
    choices: ["intro", "contact"],
    home: "intro",
    key: "portfolio@1",
    title: "Private studio",
  });

describe("PageForge draft transfer", () => {
  it.each(pageForgeStarters)("round-trips and clones every page of $id", (starter) => {
    const choices = starter.pages.map(({ key }) => key);
    const site = instantiatePageForgeTemplate({
      choices,
      home: choices[0] ?? "",
      key: pageForgeTemplateKey(starter),
      title: starter.label,
    });
    const file = createPageForgeTransfer(site, true);
    const { draft } = readPageForgeTransfer(JSON.stringify(file));
    const copy = clonePageForgeDraft(draft);
    // Export assigns deterministic local IDs, so this also compares internal links.
    expect(createPageForgeTransfer(copy, true)).toEqual(file);
    const originalIds = new Set(draft.pages.map(({ id }) => id));
    for (const page of copy.pages) expect(originalIds.has(page.id)).toBe(false);
  });

  it.each(pageForgeLayouts)("keeps hidden sections and ordering in %s transfers", (layout) => {
    const site = example();
    const [page] = site.pages;
    const first = page?.document.placements[0];
    if (!page || !first) throw new Error("Missing first placement");
    page.document.layout = layout;
    for (const placement of page.document.placements) placement.region = "main";
    first.visible = false;
    const file = createPageForgeTransfer(site, true);
    const { draft } = readPageForgeTransfer(JSON.stringify(file));
    expect(draft.pages[0]?.document).toEqual(file.site.pages[0]?.document);
    expect(draft.pages[0]?.document.placements[0]?.visible).toBe(false);
    expect(draft.pages[0]?.document.placements.some((p) => p.region === "aside")).toBe(false);
    expect(createPageForgeTransfer(draft, true)).toEqual(file);
    const unknown = JSON.parse(JSON.stringify(file));
    unknown.site.pages[0].document.schemaVersion = 99;
    expect(() => readPageForgeTransfer(JSON.stringify(unknown))).toThrow();
  });

  it("only carries original-editor images with confirmed bundled content", () => {
    const starter = pageForgeStarters.find(({ id }) => id === "photographer");
    if (!starter) throw new Error("missing starter");
    const site = instantiatePageForgeTemplate({
      choices: ["intro"],
      home: "intro",
      key: pageForgeTemplateKey(starter),
      title: "Mira",
    });
    const gallerySection = site.pages[0]?.sections.find(
      ({ document }) => document.kind === "gallery",
    );
    if (gallerySection?.document.kind !== "gallery") throw new Error("missing");
    gallerySection.document.images = [
      { alt: "Shore", assetId: "40000000-0000-4000-8000-000000000001", caption: "Dawn" },
    ];
    for (const content of [true, false]) {
      const file = createPageForgeTransfer(site, content);
      const exported = file.site.pages
        .flatMap(({ sections }) => sections)
        .flatMap(({ document }) => (document.kind === "gallery" ? [document] : []));
      expect(exported.length).toBeGreaterThan(0);
      for (const section of exported) expect(section.images).toEqual([]);
    }
    const resources = {
      assets: [
        {
          id: gallerySection.document.images[0]!.assetId,
          label: "Coast",
          png: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
        },
      ],
      collections: [],
    };
    const file = createPageForgeTransfer({ ...site, resources }, true);
    const copy = clonePageForgeDraft(readPageForgeTransfer(JSON.stringify(file)).draft);
    expect(copy.pages[0]?.sections).toContainEqual(
      expect.objectContaining({
        document: expect.objectContaining({
          images: [{ alt: "Shore", assetId: copy.resources?.assets[0]?.id, caption: "Dawn" }],
        }),
      }),
    );
    expect(() =>
      readPageForgeTransfer(JSON.stringify({ ...file, includesContent: false })),
    ).toThrow();
    expect(() => readPageForgeTransfer(JSON.stringify({ ...file, version: 1 }))).toThrow();
  });

  it("drops list copy and links from a structure-only transfer", () => {
    const starter = pageForgeStarters.find(({ id }) => id === "saas-landing");
    if (!starter) throw new Error("missing starter");
    const site = instantiatePageForgeTemplate({
      choices: ["intro"],
      home: "intro",
      key: pageForgeTemplateKey(starter),
      title: "Relay",
    });
    const file = createPageForgeTransfer(site, false);
    const lists = file.site.pages
      .flatMap(({ sections }) => sections)
      .flatMap(({ document }) => (document.kind === "list" ? [document] : []));
    expect(lists.length).toBeGreaterThan(0);
    for (const list of lists) {
      for (const item of list.items) {
        expect(item.url).toBeUndefined();
        expect(item.body).toBeUndefined();
        expect(item.title).toMatch(/^Item \d+$/);
      }
    }
  });

  it("strips content from config exports and remaps all associations on application", () => {
    const source = example();
    const config = createPageForgeTransfer(source, false);
    const serialized = JSON.stringify(config);
    for (const value of [
      "Private studio",
      "Alex Rivera",
      "Contact Alex",
      "example.com/inquiry",
      ...source.pages.map(({ id }) => id),
    ])
      expect(serialized).not.toContain(value);
    const { draft } = readPageForgeTransfer(serialized);
    const copy = clonePageForgeDraft(draft);
    expect(copy.settings.homePageId).toBe(copy.pages[0]?.id);
    expect(copy.settings.navigation).toEqual(copy.pages.map(({ id }) => id));
    expect(copy.pages[0]?.id).not.toBe(source.pages[0]?.id);
    expect(copy.pages[0]?.sections).toContainEqual(
      expect.objectContaining({
        document: expect.objectContaining({
          destination: { pageId: copy.pages[1]?.id, type: "page" },
        }),
      }),
    );
    expect(copy.pages[0]?.document.placements[0]?.sectionId).toBe(copy.pages[0]?.sections[0]?.id);
  });

  it("keeps edited copy in a content export while stripping site-bound images", () => {
    const source = example();
    const hero = source.pages[0]?.sections[0]?.document;
    if (hero?.kind !== "hero") throw new Error("Missing fixture hero");
    hero.image = { alt: "Private asset label", assetId: crypto.randomUUID() };
    const { draft, warnings } = readPageForgeTransfer(
      JSON.stringify(createPageForgeTransfer(source, true)),
    );
    expect(JSON.stringify(draft)).toContain("Alex Rivera");
    expect(JSON.stringify(draft)).not.toContain(hero.image.assetId);
    expect(JSON.stringify(draft)).not.toContain("Private asset label");
    expect(warnings.join(" ")).toMatch(/images/i);
  });

  it("rejects unsupported envelopes and foreign references", () => {
    const source = example();
    source.settings.navigation.push(crypto.randomUUID());
    expect(() =>
      readPageForgeTransfer(
        JSON.stringify({
          format: "mystudio.pageforge-site",
          includesContent: true,
          site: source,
          version: 1,
        }),
      ),
    ).toThrow();
    expect(() =>
      readPageForgeTransfer(
        JSON.stringify({
          format: "mystudio.pageforge-site",
          includesContent: true,
          site: example(),
          version: 2,
        }),
      ),
    ).toThrow();
  });
});
