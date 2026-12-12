// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AssistantFeedback } from "./AssistantFeedback";

describe("AssistantFeedback", () => {
  afterEach(cleanup);

  it("renders the heading and entries, and nothing without entries", () => {
    const { container, rerender } = render(
      <AssistantFeedback>
        <li>Summary feedback</li>
      </AssistantFeedback>,
    );
    expect(screen.getByRole("heading", { name: "Feedback by section" })).toBeTruthy();
    expect(screen.getByText("Summary feedback")).toBeTruthy();

    rerender(<AssistantFeedback />);
    expect(container.innerHTML).toBe("");
  });
});
