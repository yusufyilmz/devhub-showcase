import { describe, expect, it } from "vitest";

import { pageRecipeJsonSchema, pageRecipeSchema } from "./recipe-schema";
import { recipeSceneKeys } from "./scenes";

const validRecipe = {
  language: "en",
  missingFacts: ["Opening hours"],
  pages: [
    {
      layout: "cover",
      sections: [
        {
          body: "Fictional bakery in Lisbon.",
          heading: "Bread made slowly",
          items: [],
          label: "",
          scene: "intro-centered",
          surface: "plain",
          target: "",
          width: "contained",
        },
      ],
      slug: "home",
      title: "Home",
    },
  ],
  summary: "A one-page bakery site.",
  title: "Fictional Bakery",
};

// Walks a JSON Schema and collects every object that breaks the subset both providers accept.
function schemaProblems(node: unknown, path = "$"): string[] {
  if (Array.isArray(node))
    return node.flatMap((item, index) => schemaProblems(item, `${path}[${index}]`));
  if (!node || typeof node !== "object") return [];
  const record = node as Record<string, unknown>;
  const problems: string[] = [];
  for (const key of ["oneOf", "not", "minimum", "maximum", "multipleOf", "nullable", "$schema"]) {
    if (key in record) problems.push(`${path} uses ${key}`);
  }
  if (Array.isArray(record.type)) problems.push(`${path} uses a union type`);
  if (typeof record.minItems === "number" && record.minItems > 1) {
    problems.push(`${path} uses minItems above 1`);
  }
  if ("maxItems" in record) problems.push(`${path} uses maxItems`);
  if (record.type === "object") {
    if (record.additionalProperties !== false) problems.push(`${path} allows extra keys`);
    const keys = Object.keys((record.properties ?? {}) as Record<string, unknown>);
    const required = [...((record.required as string[]) ?? [])].sort();
    if (JSON.stringify(required) !== JSON.stringify([...keys].sort())) {
      problems.push(`${path} does not require every property`);
    }
  }
  for (const [key, value] of Object.entries(record)) {
    problems.push(...schemaProblems(value, `${path}.${key}`));
  }
  return problems;
}

describe("pageRecipeSchema", () => {
  it("accepts a compact recipe built only from closed lists", () => {
    expect(pageRecipeSchema.parse(validRecipe)).toEqual(validRecipe);
  });

  it("rejects a scene outside the closed list", () => {
    const recipe = structuredClone(validRecipe);
    const [page] = recipe.pages;
    const [section] = page?.sections ?? [];
    if (section) section.scene = "gallery-grid" as never;
    expect(() => pageRecipeSchema.parse(recipe)).toThrow();
  });

  it("rejects unknown keys so a model cannot smuggle in a command", () => {
    expect(() => pageRecipeSchema.parse({ ...validRecipe, commands: [] })).toThrow();
  });

  it("rejects a slug that the editor would not accept as a page path", () => {
    const recipe = structuredClone(validRecipe);
    const [page] = recipe.pages;
    if (page) page.slug = "Home Page";
    expect(() => pageRecipeSchema.parse(recipe)).toThrow();
    if (page) page.slug = "tr";
    expect(() => pageRecipeSchema.parse(recipe)).toThrow();
  });

  it("caps the number of pages and sections", () => {
    const recipe = structuredClone(validRecipe);
    const [template] = recipe.pages;
    if (!template) throw new Error("The fixture has no page.");
    recipe.pages = Array.from({ length: 7 }, (_, index) => ({
      ...template,
      slug: `page-${index}`,
    }));
    expect(() => pageRecipeSchema.parse(recipe)).toThrow();
  });
});

describe("pageRecipeJsonSchema", () => {
  it("stays inside the JSON Schema subset that the providers accept", () => {
    expect(schemaProblems(pageRecipeJsonSchema)).toEqual([]);
  });

  it("lists every scene key as a closed enum", () => {
    const sceneSchema = JSON.stringify(pageRecipeJsonSchema);
    for (const key of recipeSceneKeys) expect(sceneSchema).toContain(`"${key}"`);
  });
});
