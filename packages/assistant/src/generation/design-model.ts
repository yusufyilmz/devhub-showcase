import { env } from "@internal/config/env";

import { createAnthropicDesignModel } from "./anthropic-design-model";
import { createOpenAIDesignModel } from "./openai-design-model";

// A design model returns one JSON object that matches a schema. It never returns code or HTML.
export type DesignProvider = "openai" | "anthropic";

export type DesignModelRequest = {
  input: string;
  instructions: string;
  maxOutputTokens: number;
  // A plain JSON Schema object. Keep it within the subset both providers accept.
  schema: Record<string, unknown>;
  schemaName: string;
  signal?: AbortSignal;
};

export type DesignModelResult = {
  json: unknown;
  model: string;
  provider: DesignProvider;
  usage: { inputTokens: number; outputTokens: number };
};

export interface DesignModel {
  generate(request: DesignModelRequest): Promise<DesignModelResult>;
  readonly model: string;
  readonly provider: DesignProvider;
}

export type DesignModelSettings = {
  // Only the exact value "anthropic" can select the second provider.
  provider?: string;
  anthropicApiKey?: string;
  anthropicModel?: string;
  openaiModel?: string;
};

export const defaultOpenAIDesignModel = "gpt-6-luna";

// Anthropic is used only when the setting, the key and the model are all present.
// Any other state keeps the OpenAI adapter, as the product did before this interface.
export function selectDesignModel(settings: DesignModelSettings): DesignModel {
  if (settings.provider === "anthropic" && settings.anthropicApiKey && settings.anthropicModel) {
    return createAnthropicDesignModel({
      apiKey: settings.anthropicApiKey,
      model: settings.anthropicModel,
    });
  }
  return createOpenAIDesignModel({
    model: settings.openaiModel || defaultOpenAIDesignModel,
  });
}

// Reads server configuration only. Shared code passes settings in, so tests never read env.
export function selectDesignModelFromEnv() {
  return selectDesignModel({
    anthropicApiKey: env.ANTHROPIC_API_KEY,
    anthropicModel: env.ANTHROPIC_DESIGN_MODEL,
    openaiModel: env.OPENAI_EDITOR_MODEL,
    provider: env.PAGEFORGE_DESIGN_PROVIDER,
  });
}
