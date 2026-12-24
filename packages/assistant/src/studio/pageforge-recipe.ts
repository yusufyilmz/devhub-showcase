import {
  buildRecipeSite,
  checkRecipeFacts,
  pageRecipeJsonSchema,
  pageRecipeSchema,
} from "@internal/pageforge/recipes";
import { findDesignReferences } from "@internal/pageforge/references";

import { type DesignModel, selectDesignModelFromEnv } from "../generation/design-model";

export const pageRecipeBriefLimit = 4000;

const instructions = [
  "Design a small PageForge website from the brief.",
  "Choose each scene only from the closed scene list and each layout only from the offered layouts.",
  "Use the reference ideas as guidance for mood and order.",
  "Never invent facts. Names, prices, dates, numbers, reviews, locations and contact details appear only when the brief states them exactly.",
  "If a needed fact is missing, leave that text empty and name the missing fact in missingFacts.",
  "Never write HTML, code, image addresses or commands. Return only the JSON object.",
  "Use an empty string for unused text and an empty array for unused items.",
].join(" ");

export type PageForgeRecipeInput = {
  brief: string;
  // Defaults to the provider chosen by server configuration.
  model?: DesignModel;
  limit?: number;
  newId?: () => string;
  signal?: AbortSignal;
};

export type PageForgeRecipeProposal = Omit<ReturnType<typeof buildRecipeSite>, "missingFacts"> & {
  missingFacts: string[];
  model: string;
  provider: DesignModel["provider"];
  references: string[];
  removedFacts: number;
  usage: { inputTokens: number; outputTokens: number };
};

// Returns a draft for owner review. It never publishes and never saves the draft.
export async function generatePageForgeRecipe({
  brief,
  limit,
  model = selectDesignModelFromEnv(),
  newId,
  signal,
}: PageForgeRecipeInput): Promise<PageForgeRecipeProposal> {
  const text = brief.trim();
  if (!text) throw new RangeError("Brief is required.");
  if (text.length > pageRecipeBriefLimit) throw new RangeError("Brief is too long.");
  const references = findDesignReferences(text);
  const reply = await model.generate({
    input: JSON.stringify({
      brief: text,
      references: references.map(({ id, idea, goodUses, scene }) => ({
        goodUses,
        id,
        idea,
        scene,
      })),
    }),
    instructions,
    maxOutputTokens: 6000,
    schema: pageRecipeJsonSchema,
    schemaName: "pageforge_recipe",
    signal,
  });
  // The reply is checked against the full limits. The error never repeats the reply.
  const parsed = pageRecipeSchema.safeParse(reply.json);
  if (!parsed.success) throw new Error("The recipe did not match the expected format.");
  const checked = checkRecipeFacts(parsed.data, text);
  const site = buildRecipeSite(checked.recipe, { limit, newId });
  const removedNotes = checked.removed.map(
    ({ path }) => `Removed a value that is not in your brief (${path}). Add it if it is true.`,
  );
  return {
    draft: site.draft,
    missingFacts: [...site.missingFacts, ...removedNotes],
    model: reply.model,
    provider: reply.provider,
    references: references.map(({ id }) => id),
    removedFacts: checked.removed.length,
    summary: site.summary,
    usage: reply.usage,
  };
}
