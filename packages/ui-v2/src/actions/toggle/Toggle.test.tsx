// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Toggle } from "./Toggle";

describe("Toggle", () => {
  afterEach(cleanup);

  it("reports its pressed state with aria-pressed and calls back on press", () => {
    const onPressedChange = vi.fn();
    render(
      <Toggle aria-label="Bold" onPressedChange={onPressedChange}>
        B
      </Toggle>,
    );
    const toggle = screen.getByRole("button", { name: "Bold" });
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(toggle);
    expect(onPressedChange).toHaveBeenCalledWith(true);
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
  });

  it("has no decorative motion when disabled", () => {
    render(
      <Toggle aria-label="Bold" disabled>
        B
      </Toggle>,
    );
    expect(screen.getByRole("button").classList.contains("motion-press")).toBe(false);
  });
});
