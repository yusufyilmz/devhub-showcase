// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AnimatedTooltip } from "./AnimatedTooltip";

afterEach(cleanup);

describe("AnimatedTooltip", () => {
  it("shows its label when the trigger receives focus", async () => {
    render(
      <AnimatedTooltip content="Open the preview" delay={0}>
        <button type="button">Preview</button>
      </AnimatedTooltip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Preview" }));
    expect(await screen.findByRole("tooltip")).toBeTruthy();
    expect(screen.getByRole("tooltip").textContent).toContain("Open the preview");
  });

  it("hides on Escape", async () => {
    render(
      <AnimatedTooltip content="Open the preview" delay={0}>
        <button type="button">Preview</button>
      </AnimatedTooltip>,
    );
    const trigger = screen.getByRole("button", { name: "Preview" });
    fireEvent.focus(trigger);
    await screen.findByRole("tooltip");
    fireEvent.keyDown(trigger, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  });

  it("renders the trigger alone when disabled", () => {
    render(
      <AnimatedTooltip content="Open the preview" disabled>
        <button type="button">Preview</button>
      </AnimatedTooltip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Preview" }));
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("renders the arrow only when asked", async () => {
    const { unmount } = render(
      <AnimatedTooltip content="Arrow" delay={0}>
        <button type="button">Preview</button>
      </AnimatedTooltip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Preview" }));
    await screen.findByRole("tooltip");
    expect(document.querySelector("[data-slot='animated-tooltip-arrow']")).not.toBeNull();
    unmount();
    render(
      <AnimatedTooltip arrow={false} content="No arrow" delay={0}>
        <button type="button">Preview</button>
      </AnimatedTooltip>,
    );
    fireEvent.focus(screen.getByRole("button", { name: "Preview" }));
    await screen.findByRole("tooltip");
    expect(document.querySelector("[data-slot='animated-tooltip-arrow']")).toBeNull();
  });
});
