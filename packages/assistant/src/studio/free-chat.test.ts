import { beforeEach, describe, expect, it, vi } from "vitest";

import { answerStudioQuestion } from "./free-chat";

const generate = vi.hoisted(() => vi.fn());
vi.mock("@internal/config/env", () => ({ env: { OPENAI_EDITOR_MODEL: "fixture-model" } }));
vi.mock("../generation/provider", () => ({
  AssistantService: class {
    generate = generate;
  },
}));

describe("Free companion provider boundary", () => {
  beforeEach(() => {
    generate.mockReset();
  });

  it("sends a single bounded question with storage off and no workspace or tools", async () => {
    const message = "How do I preview a page?";
    generate.mockResolvedValue({ output_text: "Open Preview.", status: "completed" });
    await expect(answerStudioQuestion(message)).resolves.toBe("Open Preview.");
    expect(generate).toHaveBeenCalledWith(
      "EDITOR",
      {
        input: [{ content: message, role: "user" }],
        instructions: expect.stringContaining("150 words"),
        max_output_tokens: 400,
        model: "fixture-model",
        store: false,
      },
      expect.any(AbortSignal),
    );
  });

  it.each([
    { output_text: "  ", status: "completed" },
    { output_text: "Unfinished", status: "incomplete" },
  ])("rejects unusable replies before counting them ($status)", async (reply) => {
    generate.mockResolvedValue(reply);
    await expect(answerStudioQuestion("How do I preview a page?")).rejects.toThrow(
      "Incomplete reply",
    );
  });
});
