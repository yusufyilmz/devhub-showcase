import { describe, expect, it } from "vitest";

import { layoutSupportsRegion, pageForgePageSchema, pageForgeSiteSchema } from "@internal/types";

import { buildRecipeSection, buildRecipeSite } from "./build-site";
import type { PageRecipe, RecipePage, RecipeSection } from "./recipe-schema";

function section(patch: Partial<RecipeSection>): RecipeSection {
  return {
    body: "",
    heading: "",
    items: [],
    label: "",
    scene: "prose",
    surface: "plain",
    target: "",
    width: "contained",
    ...patch,
  };
}

function page(patch: Partial<RecipePage>): RecipePage {
  return {
    layout: "flow",
    sections: [section({ body: "Fictional copy." })],
    slug: "home",
    title: "Home",
    ...patch,
  };
}

const recipe: PageRecipe = {
  language: "tr",
  missingFacts: ["Adres"],
  pages: [
    page({
      layout: "cover",
      sections: [
        section({ heading: "Fictional Atölye", scene: "intro-centered" }),
        section({
          body: "Aylık paket 1.200 TL.",
          items: [{ body: "Temel", meta: "1.200 TL", title: "Paket" }],
          scene: "pricing",
        }),
        section({ label: "Kaydol", scene: "action", target: "iletisim" }),
      ],
    }),
    page({
      sections: [section({ body: "Fictional contact copy." })],
      slug: "iletisim",
      title: "İletişim",
    }),
  ],
  summary: "Fictional workshop site.",
  title: "Fictional Atölye",
};

let counter = 0;
const newId = () => {
  counter += 1;
  return `00000000-0000-4000-8000-${String(counter).padStart(12, "0")}`;
};

describe("buildRecipeSite", () => {
  it("returns a site that the editor schema accepts", () => {
    counter = 0;
    const { draft } = buildRecipeSite(recipe, { newId });

    expect(() => pageForgeSiteSchema.parse(draft)).not.toThrow();
    expect(draft.settings.language).toBe("tr");
    expect(draft.settings.homePageId).toBe(draft.pages[0]?.id);
    expect(draft.settings.navigation).toEqual(draft.pages.map(({ id }) => id));
  });

  it("places the first section of a cover page in the hero region, then the main region", () => {
    counter = 0;
    const { draft } = buildRecipeSite(recipe, { newId });
    const [home] = draft.pages;
    const regions = home?.document.placements.map(({ region }) => region);

    expect(regions).toEqual(["hero", "main", "main"]);
    for (const placement of home?.document.placements ?? []) {
      expect(layoutSupportsRegion(home?.document.layout ?? "flow", placement.region)).toBe(true);
    }
    expect(() => pageForgePageSchema.parse(home?.document)).not.toThrow();
  });

  it("links an action to the page with the matching recipe slug", () => {
    counter = 0;
    const { draft } = buildRecipeSite(recipe, { newId });
    const contact = draft.pages[1];
    const action = draft.pages[0]?.sections.find(({ document }) => document.kind === "cta");

    expect(action?.document).toMatchObject({
      destination: { pageId: contact?.id, type: "page" },
      kind: "cta",
      label: "Kaydol",
    });
  });

  it("maps a pricing scene to a list with the price in its meta field", () => {
    counter = 0;
    const { draft } = buildRecipeSite(recipe, { newId });
    const pricing = draft.pages[0]?.sections[1]?.document;

    expect(pricing).toMatchObject({
      items: [{ meta: "1.200 TL", title: "Paket" }],
      kind: "list",
    });
    expect(draft.pages[0]?.document.placements[1]?.presentation.variant).toBe("pricing");
  });

  it("leaves out a section that has no text from the brief and reports it as missing", () => {
    counter = 0;
    const sparse: PageRecipe = {
      ...recipe,
      pages: [
        page({
          sections: [section({ heading: "", scene: "intro-stacked" }), section({ body: "Kept." })],
        }),
      ],
    };

    const { draft, missingFacts } = buildRecipeSite(sparse, { newId });

    expect(draft.pages[0]?.sections).toHaveLength(1);
    expect(missingFacts.some((entry) => entry.includes("left out"))).toBe(true);
  });

  it("keeps the recipe's own missing facts in the result", () => {
    counter = 0;
    const { missingFacts, summary } = buildRecipeSite(recipe, { newId });
    expect(missingFacts).toContain("Adres");
    expect(summary).toBe("Fictional workshop site.");
  });

  it("rejects a recipe whose page slugs repeat", () => {
    counter = 0;
    const repeated = { ...recipe, pages: [page({}), page({})] };
    expect(() => buildRecipeSite(repeated, { newId })).toThrow("Proposal repeats a page slug");
  });

  it("refuses a proposal above the page allowance", () => {
    counter = 0;
    expect(() => buildRecipeSite(recipe, { limit: 1, newId })).toThrow("exceeds page allowance");
  });
});

describe("buildRecipeSection", () => {
  it("turns one selected section into a section document with its presentation", () => {
    const built = buildRecipeSection(
      section({
        body: "Fictional line.",
        heading: "Kısa başlık",
        scene: "prose",
        surface: "muted",
      }),
      () => "00000000-0000-4000-8000-000000000999",
    );

    expect(built).toMatchObject({
      document: { body: "Fictional line.", heading: "Kısa başlık", kind: "text", schemaVersion: 1 },
      id: "00000000-0000-4000-8000-000000000999",
      presentation: { surface: "muted", variant: "prose", width: "contained" },
    });
    expect(buildRecipeSection(section({ body: "" }))).toBeNull();
  });
});
