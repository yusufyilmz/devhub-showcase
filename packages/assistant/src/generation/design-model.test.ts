import { describe, expect, it, vi } from "vitest";

import { selectDesignModel } from "./design-model";
import { createOpenAIDesignModel } from "./openai-design-model";
import type { AssistantService } from "./provider";

const schema = {
  additionalProperties: false,
  properties: { title: { type: "string" } },
  required: ["title"],
  type: "object",
};

describe("selectDesignModel", () => {
  const anthropicReady = {
    anthropicApiKey: "fictional-key",
    anthropicModel: "claude-sonnet-5-6",
    provider: "anthropic",
  };

  it("keeps OpenAI when no provider setting is present", () => {
    expect(selectDesignModel({ anthropicApiKey: "fictional-key" }).provider).toBe("openai");
  });

  it("keeps OpenAI when the Anthropic key or model is missing", () => {
    expect(selectDesignModel({ ...anthropicReady, anthropicApiKey: undefined }).provider).toBe(
      "openai",
    );
    expect(selectDesignModel({ ...anthropicReady, anthropicModel: undefined }).provider).toBe(
      "openai",
    );
  });

  it("keeps OpenAI for any provider value other than the explicit anthropic setting", () => {
    expect(selectDesignModel({ ...anthropicReady, provider: "Anthropic " }).provider).toBe(
      "openai",
    );
    expect(selectDesignModel({ ...anthropicReady, provider: "" }).provider).toBe("openai");
  });

  it("selects Anthropic only when the setting, key and model are all present", () => {
    const model = selectDesignModel(anthropicReady);
    expect(model.provider).toBe("anthropic");
    expect(model.model).toBe("claude-sonnet-5-6");
  });

  it("uses the configured OpenAI model, or the existing default, for the OpenAI adapter", () => {
    expect(selectDesignModel({ openaiModel: "configured-model" }).model).toBe("configured-model");
    expect(selectDesignModel({}).model).toBe("gpt-6-luna");
  });
});

describe("createOpenAIDesignModel", () => {
  it("runs through the existing EDITOR assistant path with a strict JSON schema", async () => {
    const generate = vi.fn().mockResolvedValue({
      output_text: '{"title":"Fictional Studio"}',
      status: "completed",
      usage: { input_tokens: 80, output_tokens: 20 },
    });
    const assistant = { generate } as unknown as AssistantService;
    const model = createOpenAIDesignModel({ assistant, model: "configured-model" });

    const result = await model.generate({
      input: "{}",
      instructions: "Return a recipe.",
      maxOutputTokens: 1000,
      schema,
      schemaName: "pageforge_recipe",
    });

    expect(generate).toHaveBeenCalledOnce();
    const [task, parameters] = generate.mock.calls[0] as [string, Record<string, unknown>];
    expect(task).toBe("EDITOR");
    expect(parameters).toMatchObject({
      instructions: "Return a recipe.",
      max_output_tokens: 1000,
      model: "configured-model",
      store: false,
      text: {
        format: { name: "pageforge_recipe", schema, strict: true, type: "json_schema" },
      },
    });
    expect(result).toEqual({
      json: { title: "Fictional Studio" },
      model: "configured-model",
      provider: "openai",
      usage: { inputTokens: 80, outputTokens: 20 },
    });
  });

  it("rejects an incomplete OpenAI response", async () => {
    const assistant = {
      generate: vi.fn().mockResolvedValue({ output_text: "", status: "incomplete" }),
    } as unknown as AssistantService;
    const model = createOpenAIDesignModel({ assistant, model: "configured-model" });

    await expect(
      model.generate({
        input: "{}",
        instructions: "x",
        maxOutputTokens: 10,
        schema,
        schemaName: "s",
      }),
    ).rejects.toThrow("Proposal incomplete");
  });
});
