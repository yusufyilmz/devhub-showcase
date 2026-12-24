import { z } from "zod";

import { pageForgeAuthoringSlugSchema, placementSurfaces, placementWidths } from "@internal/types";

import { recipeSceneKeys } from "./scenes";

// Two layouts keep recipes free of side regions. The builder places sections into regions.
export const recipeLayouts = ["flow", "cover"] as const;
export const recipeLanguages = ["en", "tr"] as const;

export const recipeLimits = { items: 12, missingFacts: 12, pages: 6, sections: 8 } as const;

const text = (max: number) => z.string().trim().max(max);
const required = (max: number) => text(max).min(1);

export const recipeItemSchema = z.strictObject({
  body: text(600),
  meta: text(120),
  title: required(120),
});

export const recipeSectionSchema = z.strictObject({
  body: text(3000),
  heading: text(120),
  items: z.array(recipeItemSchema).max(recipeLimits.items),
  label: text(120),
  scene: z.enum(recipeSceneKeys),
  surface: z.enum(placementSurfaces),
  target: text(64),
  width: z.enum(placementWidths),
});

export const recipePageSchema = z.strictObject({
  layout: z.enum(recipeLayouts),
  sections: z.array(recipeSectionSchema).min(1).max(recipeLimits.sections),
  slug: pageForgeAuthoringSlugSchema,
  title: required(120),
});

export const pageRecipeSchema = z.strictObject({
  language: z.enum(recipeLanguages),
  missingFacts: z.array(text(240).min(1)).max(recipeLimits.missingFacts),
  pages: z.array(recipePageSchema).min(1).max(recipeLimits.pages),
  summary: text(500),
  title: required(120),
});

export type PageRecipe = z.output<typeof pageRecipeSchema>;
export type RecipePage = z.output<typeof recipePageSchema>;
export type RecipeSection = z.output<typeof recipeSectionSchema>;
export type RecipeItem = z.output<typeof recipeItemSchema>;

const string = { type: "string" } as const;
const stringEnum = (values: readonly string[]) => ({ enum: [...values], type: "string" });
const object = (properties: Record<string, unknown>) => ({
  additionalProperties: false,
  properties,
  required: Object.keys(properties),
  type: "object",
});

// The schema sent to the model. It keeps to the JSON Schema subset that the providers accept:
// no union types, no numeric or length limits, no oneOf and every property required.
// Unused text is an empty string. The Zod schema above enforces the limits after the reply.
export const pageRecipeJsonSchema = object({
  language: stringEnum(recipeLanguages),
  missingFacts: { items: string, type: "array" },
  pages: {
    items: object({
      layout: stringEnum(recipeLayouts),
      sections: {
        items: object({
          body: string,
          heading: string,
          items: {
            items: object({ body: string, meta: string, title: string }),
            type: "array",
          },
          label: string,
          scene: stringEnum(recipeSceneKeys),
          surface: stringEnum(placementSurfaces),
          target: string,
          width: stringEnum(placementWidths),
        }),
        minItems: 1,
        type: "array",
      },
      slug: { pattern: "^[a-z0-9]+(-[a-z0-9]+)*$", type: "string" },
      title: string,
    }),
    minItems: 1,
    type: "array",
  },
  summary: string,
  title: string,
});
