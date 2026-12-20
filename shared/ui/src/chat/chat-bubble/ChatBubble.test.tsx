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
    expect(bubble.classList.contains("bg-primary/10")).toBe(true);
  });

  it("uses a stronger brand tint for sent messages and a softer tint for system lines", () => {
    const { rerender } = render(<ChatBubble variant="sent">Sent</ChatBubble>);
    expect(screen.getByText("Sent").classList.contains("bg-primary/20")).toBe(true);
    rerender(<ChatBubble variant="system">Saved</ChatBubble>);
    expect(screen.getByText("Saved").classList.contains("bg-primary/5")).toBe(true);
  });

  it("uses a lighter shadow on sent messages than on received messages", () => {
    const { rerender } = render(<ChatBubble>Received</ChatBubble>);
    expect(screen.getByText("Received").classList.contains("shadow-sm")).toBe(true);
    rerender(<ChatBubble variant="sent">Sent</ChatBubble>);
    expect(screen.getByText("Sent").classList.contains("shadow-xs")).toBe(true);
  });

  it("opts in to arrival motion without remounting during streaming", () => {
    const { rerender } = render(<ChatBubble>History</ChatBubble>);
    expect(screen.getByText("History").hasAttribute("data-arriving")).toBe(false);
    rerender(<ChatBubble arriving>New</ChatBubble>);
    const message = screen.getByText("New");
    expect(message.hasAttribute("data-arriving")).toBe(true);
    rerender(<ChatBubble arriving>New text</ChatBubble>);
    expect(screen.getByText("New text")).toBe(message);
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
