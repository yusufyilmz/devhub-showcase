import { describe, expect, it, vi } from "vitest";

import { createAnthropicDesignModel } from "./anthropic-design-model";
import type { DesignModelRequest } from "./design-model";

const request: DesignModelRequest = {
  input: JSON.stringify({ brief: "Fictional bakery in Lisbon" }),
  instructions: "Return a recipe.",
  maxOutputTokens: 4000,
  schema: {
    additionalProperties: false,
    properties: { title: { type: "string" } },
    required: ["title"],
    type: "object",
  },
  schemaName: "pageforge_recipe",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    headers: { "content-type": "application/json" },
    status,
  });
}

describe("createAnthropicDesignModel", () => {
  it("sends one Messages API request with a JSON schema and the pinned API version", async () => {
    const fetch = vi.fn().mockResolvedValue(
      jsonResponse({
        content: [{ text: '{"title":"Fictional Bakery"}', type: "text" }],
        stop_reason: "end_turn",
        usage: { input_tokens: 120, output_tokens: 40 },
      }),
    );
    const model = createAnthropicDesignModel({
      apiKey: "fictional-key",
      fetch,
      model: "claude-sonnet-5-6",
    });

    const result = await model.generate(request);

    expect(fetch).toHaveBeenCalledOnce();
    const [url, init] = fetch.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.anthropic.com/v1/messages");
    expect(init.method).toBe("POST");
    const headers = init.headers as Record<string, string>;
    expect(headers["x-api-key"]).toBe("fictional-key");
    expect(headers["anthropic-version"]).toBe("2026-10-21");
    const body = JSON.parse(String(init.body));
    expect(body).toMatchObject({
      max_tokens: 4000,
      messages: [{ content: request.input, role: "user" }],
      model: "claude-sonnet-5-6",
      output_config: {
        format: { schema: request.schema, type: "json_schema" },
      },
      system: "Return a recipe.",
    });
    expect(body.tools).toBeUndefined();
    expect(result).toEqual({
      json: { title: "Fictional Bakery" },
      model: "claude-sonnet-5-6",
      provider: "anthropic",
      usage: { inputTokens: 120, outputTokens: 40 },
    });
  });

  it("refuses output that did not end normally, without parsing it", async () => {
    const model = createAnthropicDesignModel({
      apiKey: "fictional-key",
      fetch: vi.fn().mockResolvedValue(
        jsonResponse({
          content: [{ text: '{"title":"Cut', type: "text" }],
          stop_reason: "max_tokens",
          usage: { input_tokens: 1, output_tokens: 1 },
        }),
      ),
      model: "claude-sonnet-5-6",
    });

    await expect(model.generate(request)).rejects.toThrow("Proposal incomplete");
  });

  it("reports a failed HTTP status without echoing the key or the response body", async () => {
    const model = createAnthropicDesignModel({
      apiKey: "fictional-key",
      fetch: vi
        .fn()
        .mockResolvedValue(jsonResponse({ error: { message: "fictional-key is invalid" } }, 401)),
      model: "claude-sonnet-5-6",
    });

    const failure = await model.generate(request).catch((error: unknown) => error);
    expect(failure).toBeInstanceOf(Error);
    expect((failure as Error).message).toBe("Anthropic request failed with status 401.");
    expect((failure as Error).message).not.toContain("fictional-key");
  });

  it("rejects a response that is not valid JSON", async () => {
    const model = createAnthropicDesignModel({
      apiKey: "fictional-key",
      fetch: vi.fn().mockResolvedValue(
        jsonResponse({
          content: [{ text: "not json", type: "text" }],
          stop_reason: "end_turn",
          usage: { input_tokens: 1, output_tokens: 1 },
        }),
      ),
      model: "claude-sonnet-5-6",
    });

    await expect(model.generate(request)).rejects.toThrow("Proposal incomplete");
  });
});
