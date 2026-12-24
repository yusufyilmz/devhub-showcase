import type { DesignModel, DesignModelRequest, DesignModelResult } from "./design-model";

// Verified against the Messages API docs: JSON outputs use output_config.format and
// the pinned API version 2026-10-21. No beta header is needed.
export const anthropicApiVersion = "2026-10-21";
const endpoint = "https://api.anthropic.com/v1/messages";
const timeoutMs = 45_000;

type MessageBody = {
  content?: { type?: string; text?: string }[];
  stop_reason?: string | null;
  usage?: { input_tokens?: number; output_tokens?: number };
};

export function createAnthropicDesignModel(options: {
  apiKey: string;
  model: string;
  fetch?: typeof fetch;
}): DesignModel {
  const send = options.fetch ?? fetch;
  return {
    async generate(request: DesignModelRequest): Promise<DesignModelResult> {
      const signal = request.signal
        ? AbortSignal.any([request.signal, AbortSignal.timeout(timeoutMs)])
        : AbortSignal.timeout(timeoutMs);
      const response = await send(endpoint, {
        body: JSON.stringify({
          max_tokens: request.maxOutputTokens,
          messages: [{ content: request.input, role: "user" }],
          model: options.model,
          output_config: {
            format: { schema: request.schema, type: "json_schema" },
          },
          system: request.instructions,
        }),
        headers: {
          "anthropic-version": anthropicApiVersion,
          "content-type": "application/json",
          "x-api-key": options.apiKey,
        },
        method: "POST",
        signal,
      });
      // Errors name only the status, so neither the key nor the customer text is logged.
      if (!response.ok) throw new Error(`Anthropic request failed with status ${response.status}.`);
      const body = (await response.json()) as MessageBody;
      // Only a normal end of turn can hold complete JSON. A cut-off answer is refused.
      if (body.stop_reason !== "end_turn") throw new Error("Proposal incomplete");
      const text = (body.content ?? [])
        .filter((block) => block.type === "text")
        .map((block) => block.text ?? "")
        .join("");
      let json: unknown;
      try {
        json = JSON.parse(text) as unknown;
      } catch {
        throw new Error("Proposal incomplete");
      }
      return {
        json,
        model: options.model,
        provider: "anthropic",
        usage: {
          inputTokens: body.usage?.input_tokens ?? 0,
          outputTokens: body.usage?.output_tokens ?? 0,
        },
      };
    },
    model: options.model,
    provider: "anthropic",
  };
}
