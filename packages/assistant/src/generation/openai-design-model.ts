import type { DesignModel, DesignModelRequest, DesignModelResult } from "./design-model";
import { AssistantService } from "./provider";

export type OpenAIReasoningEffort = "none" | "low" | "medium" | "high";

// Reuses the EDITOR path that PageForge already calls, so the request shape is unchanged.

export function createOpenAIDesignModel(options: {
  assistant?: AssistantService;
  model: string;
  reasoningEffort?: OpenAIReasoningEffort;
}): DesignModel {
  let assistant = options.assistant;
  return {
    async generate(request: DesignModelRequest): Promise<DesignModelResult> {
      // The client is created on first use, so selecting a model never needs an API key.
      assistant ??= new AssistantService();
      const response = await assistant.generate(
        "EDITOR",
        {
          input: request.input,
          instructions: request.instructions,
          max_output_tokens: request.maxOutputTokens,
          model: options.model,
          reasoning: { effort: options.reasoningEffort ?? "none" },
          store: false,
          text: {
            format: {
              name: request.schemaName,
              schema: request.schema,
              strict: true,
              type: "json_schema",
            },
          },
        },
        request.signal,
      );
      if (response.status !== "completed" || !response.output_text)
        throw new Error("Proposal incomplete");
      return {
        json: JSON.parse(response.output_text) as unknown,
        model: options.model,
        provider: "openai",
        usage: {
          inputTokens: response.usage?.input_tokens ?? 0,
          outputTokens: response.usage?.output_tokens ?? 0,
        },
      };
    },
    model: options.model,
    provider: "openai",
  };
}
