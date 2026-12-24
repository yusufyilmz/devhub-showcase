import { describe, expect, it } from "vitest";

import {
  instantiatePageForgeTemplate,
  pageForgePilotStarters,
  pageForgeStarter,
  pageForgeTemplateKey,
} from "./templates";

describe("PageForge starter templates", () => {
  const key = `${pageForgeStarter.id}@${pageForgeStarter.version}`;
  it("remaps different applications to independent drafts and preserves placement order and homepage", () => {
    const input = { choices: ["about"], home: "about", key, title: "A first site" };
    const first = instantiatePageForgeTemplate(input);
    const second = instantiatePageForgeTemplate(input);
    const page = first.pages[0];
    expect(page?.id).toBe(first.settings.homePageId);
    expect(page?.document.placements.map((item) => item.region)).toEqual(["main", "aside"]);
    expect(page?.document.placements[0]?.sectionId).toBe(page?.sections[0]?.id);
    expect(page?.id).not.toBe(second.pages[0]?.id);
    expect(page?.sections[0]?.id).not.toBe(second.pages[0]?.sections[0]?.id);
  });
  it("rejects an unselected homepage and a stale template version", () => {
    const input = { choices: ["about"], home: "intro", key, title: "A first site" };
    expect(() => instantiatePageForgeTemplate(input)).toThrow("valid page selection");
    expect(() => instantiatePageForgeTemplate({ ...input, key: "studio-starter@2" })).toThrow(
      "Unknown starter version",
    );
  });

  it.each(pageForgePilotStarters)("applies every page of $label as editable drafts", (starter) => {
    const choices = starter.pages.map(({ key }) => key);
    const draft = instantiatePageForgeTemplate({
      choices,
      home: "intro",
      key: pageForgeTemplateKey(starter),
      title: starter.label,
    });
    expect(draft.pages).toHaveLength(choices.length);
    expect(draft.settings.homePageId).toBe(draft.pages[0]?.id);
    expect(draft.pages.flatMap(({ sections }) => sections).length).toBeGreaterThan(2);
  });

  it("creates the editorial portfolio with editable page layouts and remapped case study links", () => {
    const { pages, settings } = instantiatePageForgeTemplate({
      choices: ["intro", "work", "field-kit", "about", "writing", "gallery"],
      home: "intro",
      key: "editorial-portfolio@1",
      title: "Portfolio fixture",
    });
    const [home, work, caseStudy, about, , gallery] = pages;

    expect(pages.map(({ slug }) => slug)).toEqual([
      "home",
      "work",
      "field-kit",
      "about",
      "writing",
      "gallery",
    ]);
    expect(settings.homePageId).toBe(home?.id);
    expect(work?.sections.map(({ document }) => document)).toContainEqual(
      expect.objectContaining({ destination: { pageId: caseStudy?.id, type: "page" } }),
    );
    expect(about?.document).toMatchObject({
      layout: "split-scroll",
      placements: expect.arrayContaining([expect.objectContaining({ region: "aside" })]),
    });
    expect(gallery?.document.placements).toContainEqual(
      expect.objectContaining({ presentation: expect.objectContaining({ variant: "masonry" }) }),
    );
  });

  it("adds the editorial Work template on its own without links to unselected pages", () => {
    const { pages } = instantiatePageForgeTemplate({
      choices: ["work"],
      home: "work",
      key: "editorial-portfolio@1",
      slug: "selected-projects",
      title: "Page starter",
    });

    expect(pages.map(({ slug }) => slug)).toEqual(["selected-projects"]);
    expect(pages[0]?.sections.map(({ document }) => document.kind)).toEqual(["hero", "list"]);
  });

  it("gives the restaurant home a menu link, tonight's dishes and how to visit", () => {
    const { pages } = instantiatePageForgeTemplate({
      choices: ["intro", "menu"],
      home: "intro",
      key: "restaurant-menu@3",
      title: "Cafe",
    });
    const [home, menu] = pages;
    const sections = home?.sections.map(({ document }) => document) ?? [];
    expect(sections).toMatchObject([
      { heading: "Olive & Ember", kind: "hero" },
      { destination: { pageId: menu?.id, type: "page" }, kind: "cta", label: "See the menu" },
      { heading: "Tonight", kind: "text", menu: { currency: "EUR" } },
      { heading: "Everything starts at the hearth.", kind: "text" },
      {
        heading: "Come in",
        items: [{ meta: "Hours" }, { meta: "Find us" }, { meta: "Book" }],
        kind: "list",
      },
      { kind: "cta", label: "Open sample booking" },
    ]);
    expect(menu?.sections[0]?.document).toMatchObject({
      menu: {
        categories: [
          { name: "Small plates" },
          { name: "From the fire" },
          { name: "Pasta" },
          { name: "Sweet" },
        ],
      },
    });
  });

  it("preserves zero and omitted menu prices and removes links to omitted pages", () => {
    const key = "restaurant-menu@1";
    const menu = instantiatePageForgeTemplate({
      choices: ["menu"],
      home: "menu",
      key,
      title: "Cafe",
    });
    const section = menu.pages[0]?.sections[0]?.document;
    expect(section).toMatchObject({
      menu: {
        categories: [
          { items: [{ price: 0 }, { price: 6.5 }] },
          { items: [{ price: 12.5 }, { name: "Catch of the day" }] },
        ],
      },
    });
    const home = instantiatePageForgeTemplate({
      choices: ["intro"],
      home: "intro",
      key,
      title: "Cafe",
    });
    expect(home.pages[0]?.sections.map(({ document }) => document)).not.toContainEqual(
      expect.objectContaining({ label: "View the menu" }),
    );
  });

  it.each([
    ["trainer", "programs", "Explore programs", "Open sample consultation"],
    ["fan-page", "archive", "Browse the archive", "Open sample fan community"],
    ["showroom", "collections", "Browse the collection", "Open sample product inquiry"],
    ["emlakci", "listings", "View properties", "Open sample viewing request"],
    ["service-event", "services", "See services", "Open sample availability inquiry"],
  ])(
    "creates the editable %s starter with a working visitor path",
    (id, slug, primary, secondary) => {
      const { pages } = instantiatePageForgeTemplate({
        choices: ["intro", slug],
        home: "intro",
        key: `${id}@1`,
        title: "Starter fixture",
      });
      expect(pages[1]?.slug).toBe(slug);
      expect(pages[0]?.sections).toContainEqual(
        expect.objectContaining({
          document: expect.objectContaining({
            destination: { pageId: pages[1]?.id, type: "page" },
            kind: "cta",
            label: primary,
          }),
        }),
      );
      expect(pages[1]?.sections).toContainEqual(
        expect.objectContaining({
          document: expect.objectContaining({
            destination: {
              type: "external",
              url: expect.stringMatching(/^https:\/\/example\.com\//),
            },
            kind: "cta",
            label: secondary,
          }),
        }),
      );
      expect(
        pages[1]?.sections.some(({ document }) => document.kind === "text" && document.body),
      ).toBe(true);
    },
  );
});
