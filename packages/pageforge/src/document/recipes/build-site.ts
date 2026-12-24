import type { z } from "zod";

import { pageForgeSiteSchema } from "@internal/types";

import type { PageRecipe, RecipePage, RecipeSection } from "./recipe-schema";
import { recipeScenes } from "./scenes";

type Id = () => string;
export type RecipeSectionDocument = {
  document: Record<string, unknown>;
  presentation: {
    surface: RecipeSection["surface"];
    variant: string;
    width: RecipeSection["width"];
  };
};
export type RecipeSite = {
  draft: z.output<typeof pageForgeSiteSchema>;
  missingFacts: string[];
  summary: string;
};

const drop = (value: string) => value || undefined;

// Returns null when the scene has no text from the brief. The caller reports that as missing.
export function buildRecipeSectionDocument(
  section: RecipeSection,
  pageIds: Map<string, string>,
  firstPageId: string | undefined,
): RecipeSectionDocument | null {
  const scene = recipeScenes[section.scene];
  const presentation = { surface: section.surface, variant: scene.variant, width: section.width };
  const heading = drop(section.heading);
  const body = drop(section.body);
  if (scene.kind === "hero") {
    if (!heading) return null;
    return {
      document: { body, heading, kind: "hero", schemaVersion: 1 },
      presentation,
    };
  }
  if (scene.kind === "text") {
    if (!body) return null;
    return { document: { body, heading, kind: "text", schemaVersion: 1 }, presentation };
  }
  if (scene.kind === "cta") {
    if (!section.label || !firstPageId) return null;
    const pageId = pageIds.get(section.target) ?? firstPageId;
    return {
      document: {
        destination: { pageId, type: "page" },
        heading,
        kind: "cta",
        label: section.label,
        schemaVersion: 1,
      },
      presentation,
    };
  }
  const items = section.items
    .filter((item) => item.title)
    .map((item) => ({
      body: drop(item.body),
      meta: drop(item.meta),
      title: item.title,
    }));
  if (!items.length) return null;
  return {
    document: { body, heading, items, kind: "list", schemaVersion: 1 },
    presentation,
  };
}

// Turns one section recipe into a section document, for a single-section proposal.
export function buildRecipeSection(section: RecipeSection, newId: Id = () => crypto.randomUUID()) {
  const built = buildRecipeSectionDocument(section, new Map(), undefined);
  return built ? { ...built, id: newId() } : null;
}

// Builds the same draft shape that the Studio loads. The result is parsed with the editor schema.
export function buildRecipeSite(
  recipe: PageRecipe,
  options: { limit?: number; newId?: Id } = {},
): RecipeSite {
  if (options.limit !== undefined && recipe.pages.length > options.limit) {
    throw new RangeError("Proposal exceeds page allowance");
  }
  const slugs = recipe.pages.map(({ slug }) => slug);
  if (new Set(slugs).size !== slugs.length) throw new Error("Proposal repeats a page slug");
  const newId = options.newId ?? (() => crypto.randomUUID());
  const missing = [...recipe.missingFacts];
  const pageIds = new Map(recipe.pages.map(({ slug }) => [slug, newId()]));
  const firstPageId = recipe.pages[0] ? pageIds.get(recipe.pages[0].slug) : undefined;

  const siteTitle = recipe.title || "Untitled site";
  if (!recipe.title) missing.push("Add a site title.");

  const pages = recipe.pages.map((page: RecipePage) => {
    const id = pageIds.get(page.slug) ?? newId();
    const title = page.title || "Untitled page";
    if (!page.title) missing.push(`Add a title for the page at /${page.slug}.`);
    const sections: { document: unknown; id: string }[] = [];
    const placements: unknown[] = [];
    for (const section of page.sections) {
      const built = buildRecipeSectionDocument(section, pageIds, firstPageId);
      if (!built) {
        missing.push(
          `${title}: a ${recipeScenes[section.scene].label.toLowerCase()} section had no text from the brief and was left out.`,
        );
        continue;
      }
      const sectionId = newId();
      // A cover page puts its first section in the hero region. Other sections use main.
      const region = page.layout === "cover" && sections.length === 0 ? "hero" : "main";
      sections.push({ document: built.document, id: sectionId });
      placements.push({
        id: newId(),
        presentation: built.presentation,
        region,
        sectionId,
        visible: true,
      });
    }
    return {
      document: { layout: page.layout, placements, schemaVersion: 1, title },
      id,
      sections,
      slug: page.slug,
    };
  });

  const draft = pageForgeSiteSchema.parse({
    pages,
    settings: {
      homePageId: firstPageId ?? null,
      language: recipe.language,
      navigation: pages.map(({ id }) => id),
      schemaVersion: 1,
      theme: "system",
      title: siteTitle,
    },
  });
  return { draft, missingFacts: missing, summary: recipe.summary };
}
