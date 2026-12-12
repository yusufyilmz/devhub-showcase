// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ChatTypingIndicator } from "./ChatTypingIndicator";

describe("ChatTypingIndicator", () => {
  afterEach(cleanup);

  it("names one typing person in a polite status region", () => {
    render(<ChatTypingIndicator users={["Alex"]} />);
    const status = screen.getByRole("status");
    expect(status.getAttribute("data-users")).toBe("single");
    expect(status.textContent).toContain("Alex is typing...");
  });

  it("counts several typing people", () => {
    render(<ChatTypingIndicator users={["Alex", "Sam"]} />);
    expect(screen.getByRole("status").textContent).toContain("2 people are typing...");
    expect(screen.getByRole("status").getAttribute("data-users")).toBe("multiple");
  });

  it("uses a custom label when given", () => {
    render(<ChatTypingIndicator label="Assistant is writing" users={["Studio"]} />);
    expect(screen.getByRole("status").textContent).toContain("Assistant is writing");
  });

  it("renders nothing when nobody is typing or it is hidden", () => {
    const { container, rerender } = render(<ChatTypingIndicator users={[]} />);
    expect(container.innerHTML).toBe("");
    rerender(<ChatTypingIndicator isVisible={false} users={["Alex"]} />);
    expect(container.innerHTML).toBe("");
  });
});
