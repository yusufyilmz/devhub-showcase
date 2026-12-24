import { describe, expect, it } from "vitest";

import { checkRecipeFacts } from "./facts";
import type { PageRecipe, RecipeSection } from "./recipe-schema";

const brief =
  "Fictional yoga studio in Porto. Founded 2019. Monthly pass 60 EUR. Contact hola@lotus.example. " +
  '"The calmest hour of my week." — Ana, member since 2021';

function firstSection(recipe: PageRecipe): RecipeSection {
  const section = recipe.pages[0]?.sections[0];
  if (!section) throw new Error("The fixture has no section.");
  return section;
}

// Builds a one-section recipe and lets the test change its first section.
function recipeWith(patch: (section: RecipeSection) => void): PageRecipe {
  const recipe: PageRecipe = {
    language: "en",
    missingFacts: [],
    pages: [
      {
        layout: "flow",
        sections: [
          {
            body: "",
            heading: "Studio",
            items: [],
            label: "",
            scene: "intro-stacked",
            surface: "plain",
            target: "",
            width: "contained",
          },
        ],
        slug: "home",
        title: "Home",
      },
    ],
    summary: "A studio site.",
    title: "Lotus Studio",
  };
  patch(firstSection(recipe));
  return recipe;
}

describe("checkRecipeFacts", () => {
  it("keeps a clean recipe unchanged and reports nothing", () => {
    const recipe = recipeWith((section) => {
      section.body = "Founded in 2019, with a monthly pass of 60 EUR.";
    });
    expect(checkRecipeFacts(recipe, brief)).toEqual({ recipe, removed: [] });
  });

  it("blanks a figure, price or year that the brief does not contain", () => {
    const recipe = recipeWith((section) => {
      section.body = "Founded in 2011. Annual pass 480 EUR.";
    });

    const result = checkRecipeFacts(recipe, brief);

    expect(firstSection(result.recipe).body).toBe("");
    expect(result.removed).toEqual([
      { path: "pages[0].sections[0].body", value: "Founded in 2011. Annual pass 480 EUR." },
    ]);
  });

  it("ignores single digits such as step numbers", () => {
    const recipe = recipeWith((section) => {
      section.heading = "Step 1: book";
    });
    expect(checkRecipeFacts(recipe, brief).removed).toEqual([]);
  });

  it("matches Turkish thousands separators against the brief", () => {
    const turkish = "Aylık paket 1.200 TL. Kurucu 2019.";
    const recipe = recipeWith((section) => {
      section.body = "Aylık paket 1200 TL";
    });
    expect(checkRecipeFacts(recipe, turkish).removed).toEqual([]);
  });

  it("removes an email address or link that is not in the brief", () => {
    const recipe = recipeWith((section) => {
      section.label = "Write to sales@other.example";
    });

    const result = checkRecipeFacts(recipe, brief);

    expect(firstSection(result.recipe).label).toBe("");
    expect(result.removed).toHaveLength(1);
  });

  it("keeps a contact address that the brief supplies", () => {
    const recipe = recipeWith((section) => {
      section.label = "Write to HOLA@lotus.example";
    });
    expect(checkRecipeFacts(recipe, brief).removed).toEqual([]);
  });

  it("drops a testimonial whose quote or name is not verbatim in the brief", () => {
    const recipe = recipeWith((section) => {
      section.scene = "testimonials";
      section.items = [
        { body: "The calmest hour of my week.", meta: "", title: "Ana" },
        { body: "Best studio in the city, says a famous critic.", meta: "", title: "Critic Name" },
      ];
    });

    const result = checkRecipeFacts(recipe, brief);

    expect(firstSection(result.recipe).items).toEqual([
      { body: "The calmest hour of my week.", meta: "", title: "Ana" },
    ]);
    expect(result.removed.map((entry) => entry.path)).toEqual([
      "pages[0].sections[0].items[1].title",
      "pages[0].sections[0].items[1].body",
    ]);
  });
});
