import { describe, expect, it, vi } from "vitest";

import type {
  DesignModel,
  DesignModelRequest,
  DesignModelResult,
} from "../generation/design-model";
import { generatePageForgeRecipe } from "./pageforge-recipe";

const brief =
  "Fictional yoga studio in Porto. Founded 2019. Monthly pass 60 EUR. Contact hola@lotus.example.";

const recipeJson = {
  language: "en",
  missingFacts: ["Opening hours"],
  pages: [
    {
      layout: "cover",
      sections: [
        {
          body: "Founded 2019 in Porto.",
          heading: "Slow yoga for everyday days",
          items: [],
          label: "",
          scene: "intro-centered",
          surface: "plain",
          target: "",
          width: "contained",
        },
        {
          body: "",
          heading: "Plans",
          items: [
            { body: "", meta: "60 EUR", title: "Monthly pass" },
            { body: "", meta: "480 EUR", title: "Yearly pass" },
          ],
          label: "",
          scene: "pricing",
          surface: "card",
          target: "",
          width: "contained",
        },
        {
          body: "",
          heading: "",
          items: [],
          label: "Write to hola@lotus.example",
          scene: "action",
          surface: "plain",
          target: "",
          width: "contained",
        },
      ],
      slug: "home",
      title: "Home",
    },
  ],
  summary: "A one-page studio site.",
  title: "Lotus Studio",
};

function fakeModel(json: unknown) {
  const generate = vi.fn(
    async (_request: DesignModelRequest): Promise<DesignModelResult> => ({
      json,
      model: "fake-model",
      provider: "openai",
      usage: { inputTokens: 1200, outputTokens: 600 },
    }),
  );
  const model: DesignModel = { generate, model: "fake-model", provider: "openai" };
  return { generate, model };
}

let counter = 0;
const newId = () => {
  counter += 1;
  return `00000000-0000-4000-8000-${String(counter).padStart(12, "0")}`;
};

describe("generatePageForgeRecipe", () => {
  it("turns a brief into an editor-valid site draft with a usage record", async () => {
    counter = 0;
    const { model, generate } = fakeModel(recipeJson);

    const proposal = await generatePageForgeRecipe({ brief, model, newId });

    expect(proposal.draft.pages).toHaveLength(1);
    expect(proposal.draft.settings.title).toBe("Lotus Studio");
    expect(proposal.usage).toEqual({ inputTokens: 1200, outputTokens: 600 });
    expect(proposal.provider).toBe("openai");
    expect(generate).toHaveBeenCalledOnce();
    const request = generate.mock.calls[0]?.[0];
    expect(request?.schemaName).toBe("pageforge_recipe");
    expect(request?.input).toContain("Fictional yoga studio");
    expect(request?.instructions).toContain("Never invent");
  });

  it("sends three to five design references and no full command schema", async () => {
    counter = 0;
    const { model, generate } = fakeModel(recipeJson);
    const proposal = await generatePageForgeRecipe({ brief, model, newId });

    expect(proposal.references.length).toBeGreaterThanOrEqual(3);
    expect(proposal.references.length).toBeLessThanOrEqual(5);
    const request = generate.mock.calls[0]?.[0];
    expect(JSON.stringify(request?.schema).length).toBeLessThan(6000);
    expect(request?.input).toContain("ref-");
  });

  it("removes an invented price, keeps the rest, and reports what was removed", async () => {
    counter = 0;
    const { model } = fakeModel(recipeJson);

    const proposal = await generatePageForgeRecipe({ brief, model, newId });

    const pricing = proposal.draft.pages[0]?.sections[1]?.document;
    expect(pricing).toMatchObject({
      items: [{ meta: "60 EUR", title: "Monthly pass" }, { title: "Yearly pass" }],
    });
    expect(proposal.removedFacts).toBe(1);
    expect(proposal.missingFacts.join("\n")).toContain("not in your brief");
    expect(proposal.missingFacts).toContain("Opening hours");
  });

  it("refuses a reply that does not match the recipe schema, without echoing it", async () => {
    counter = 0;
    const { model } = fakeModel({ ...recipeJson, commands: [{ type: "delete" }] });

    const failure = await generatePageForgeRecipe({ brief, model, newId }).catch((e: unknown) => e);

    expect(failure).toBeInstanceOf(Error);
    expect((failure as Error).message).toBe("The recipe did not match the expected format.");
    expect((failure as Error).message).not.toContain("delete");
  });

  it("refuses an empty brief and an oversized brief before calling the model", async () => {
    const { model, generate } = fakeModel(recipeJson);
    await expect(generatePageForgeRecipe({ brief: "   ", model })).rejects.toThrow("Brief");
    await expect(generatePageForgeRecipe({ brief: "a".repeat(4001), model })).rejects.toThrow(
      "Brief",
    );
    expect(generate).not.toHaveBeenCalled();
  });
});
