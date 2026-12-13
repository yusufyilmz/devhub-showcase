// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ChatTyping } from "./ChatTyping";

describe("ChatTyping", () => {
  afterEach(cleanup);

  it("shares the dots with a single labelled status when users are provided", () => {
    const { rerender } = render(<ChatTyping users={["Alex"]} />);
    const status = screen.getByRole("status");
    expect(status.textContent).toBe("Alex is typing...");
    expect(status.querySelectorAll("[data-slot='chat-typing'] > span")).toHaveLength(3);
    rerender(<ChatTyping users={[]} />);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("draws three decorative dots hidden from assistive technology", () => {
    const { container } = render(<ChatTyping />);
    const root = container.querySelector("[data-slot='chat-typing']");
    expect(root?.getAttribute("aria-hidden")).toBe("true");
    expect(root?.children).toHaveLength(3);
  });

  it("draws the bubble only when asked", () => {
    const { container, rerender } = render(<ChatTyping />);
    const root = () => container.querySelector("[data-slot='chat-typing']");
    expect(root()?.getAttribute("data-bubble")).toBeNull();
    rerender(<ChatTyping bubble size="sm" />);
    expect(root()?.getAttribute("data-bubble")).toBe("true");
    expect(root()?.getAttribute("data-size")).toBe("sm");
    expect(root()?.className).toContain("bg-muted");
  });

  it("staggers the vertical movement without changing the opacity ramp", () => {
    const { container } = render(<ChatTyping />);
    const dots = container.querySelectorAll("[data-slot='chat-typing'] > span");
    expect(dots.item(0).className).not.toContain("motion-pulse");
    expect(dots.item(1).className).toContain("opacity-70");
    expect((dots[0] as HTMLElement).style.animationDelay).toBe("0ms");
    expect((dots[2] as HTMLElement).style.animationDelay).toBe("300ms");
  });
});
