import { describe, expect, it } from "vitest";

import { profile } from "@shared/config";

import { instantiatePageForgeTemplate } from "./templates";
import {
  clonePageForgeDraft,
  createPageForgeTransfer,
  importPortfolioDraft,
  readPageForgeTransfer,
} from "./transfer";

const example = () =>
  instantiatePageForgeTemplate({
    choices: ["intro", "contact"],
    home: "intro",
    key: "portfolio@1",
    title: "Private studio",
  });

describe("PageForge draft transfer", () => {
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

  it("imports only selected eligible portfolio content", () => {
    const source = {
      ...profile,
      about: ["A private introduction"],
      cvUrl: "https://example.test/private-cv",
      email: "never-copy@example.test",
      name: "Fictional Owner",
      projects: [
        {
          company: "",
          description: "Hidden project body",
          experienceId: null,
          id: "private",
          name: "Hidden project",
          public: false,
          skills: [],
          sourceUrl: null,
          url: null,
        },
      ],
      reviews: [{ body: "Internal review" }],
      summary: "My temporary summary",
    };
    const serialized = JSON.stringify(importPortfolioDraft(source, ["name", "intro", "projects"]));
    expect(serialized).toContain("Fictional Owner");
    expect(serialized).toContain("A private introduction");
    for (const value of [source.email, "Hidden project body", source.cvUrl, "Internal review"])
      expect(serialized).not.toContain(value);
    expect(JSON.stringify(importPortfolioDraft(source, ["name"]))).not.toContain(source.summary);
  });

  it("rejects unsupported envelopes and foreign references", () => {
    const source = example();
    source.settings.navigation.push(crypto.randomUUID());
    expect(() =>
      readPageForgeTransfer(
        JSON.stringify({
          format: "mydevstudio.pageforge-site",
          includesContent: true,
          site: source,
          version: 1,
        }),
      ),
    ).toThrow();
    expect(() =>
      readPageForgeTransfer(
        JSON.stringify({
          format: "mydevstudio.pageforge-site",
          includesContent: true,
          site: example(),
          version: 2,
        }),
      ),
    ).toThrow();
  });
});
