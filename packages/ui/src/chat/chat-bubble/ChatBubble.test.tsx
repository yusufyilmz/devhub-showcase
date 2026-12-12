// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ChatBubble } from "./ChatBubble";

describe("ChatBubble", () => {
  afterEach(cleanup);

  it("renders the message text with the received variant by default", () => {
    render(<ChatBubble>Your message goes here.</ChatBubble>);
    const bubble = screen.getByText("Your message goes here.");
    expect(bubble.getAttribute("data-variant")).toBe("received");
    expect(bubble.getAttribute("data-size")).toBe("md");
    expect(bubble.className).toContain("bg-card");
  });

  it("uses the primary fill for sent messages and the muted fill for system lines", () => {
    const { rerender } = render(<ChatBubble variant="sent">Sent</ChatBubble>);
    expect(screen.getByText("Sent").className).toContain("bg-primary");
    rerender(<ChatBubble variant="system">Saved</ChatBubble>);
    expect(screen.getByText("Saved").className).toContain("bg-muted");
  });

  it("passes size and extra attributes through", () => {
    render(
      <ChatBubble data-testid="bubble" size="lg">
        Larger text
      </ChatBubble>,
    );
    const bubble = screen.getByTestId("bubble");
    expect(bubble.getAttribute("data-size")).toBe("lg");
    expect(bubble.className).toContain("text-lg");
  });
});
