import { describe, expect, it } from "vitest";

import { pageForgePageContentSchema } from "../../schemas/page/pageforge";
import {
  instantiatePageForgeTemplate,
  pageForgeStarterCategories,
  pageForgeStarters,
  pageForgeTemplateKey,
} from "./templates";
import { createPageForgeTransfer } from "./transfer";

describe("PageForge block starters", () => {
  it("keeps starter ids unique and every category populated", () => {
    expect(new Set(pageForgeStarters.map(({ id }) => id)).size).toBe(pageForgeStarters.length);
    for (const category of pageForgeStarterCategories) {
      expect(pageForgeStarters.some((starter) => starter.category === category)).toBe(true);
    }
  });

  it.each(pageForgeStarters)("previews and applies every page of $label", (starter) => {
    for (const page of starter.pages) {
      expect(
        pageForgePageContentSchema.safeParse({ document: page.document, sections: page.sections })
          .success,
      ).toBe(true);
    }
    const choices = starter.pages.map(({ key }) => key);
    const draft = instantiatePageForgeTemplate({
      choices,
      home: choices[0] ?? "",
      key: pageForgeTemplateKey(starter),
      title: starter.label,
    });
    expect(draft.pages).toHaveLength(choices.length);
  });

  it("offers link-in-bio starters with social links and a photo page", () => {
    const creator = pageForgeStarters.find(({ id }) => id === "links-creator");
    const sections = creator?.pages.flatMap(({ sections }) => sections) ?? [];
    const links = sections.find(({ document }) => document.kind === "list")?.document;
    expect(links?.kind === "list" && links.items.map(({ icon }) => icon)).toEqual(
      expect.arrayContaining(["instagram", "tiktok", "onlyfans", "whatsapp"]),
    );
    expect(sections.some(({ document }) => document.kind === "gallery")).toBe(true);
  });

  it("ships galleries empty so owners add their own approved images", () => {
    const galleries = pageForgeStarters
      .flatMap(({ pages }) => pages)
      .flatMap(({ sections }) => sections)
      .flatMap(({ document }) => (document.kind === "gallery" ? [document] : []));
    expect(galleries.length).toBeGreaterThanOrEqual(5);
    for (const section of galleries) expect(section.images).toEqual([]);
  });

  it("never carries site images in a transfer file", () => {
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
});
