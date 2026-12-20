import { describe, expect, it } from "vitest";

import { ChatRole } from "@internal/types";

import { summarizeQuestions } from "./summarizer";

describe("summarizeQuestions", () => {
  it("keeps recent visitor questions in order within the history budget", () => {
    const history = summarizeQuestions(
      [
        { content: "old ".repeat(1300).trimEnd(), role: ChatRole.User },
        { content: "What did you build?", role: ChatRole.User },
        { content: "A portfolio.", role: ChatRole.Assistant },
        { content: "How did you test it?", role: ChatRole.User },
      ],
      "gpt-4.1-mini",
    );

    expect(history).toBe("Previously asked: What did you build?\nHow did you test it?");
  });
});
