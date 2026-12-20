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

  it("gives a labelled toggle room for text and preserves its controlled state", () => {
    const onPressedChange = vi.fn();
    render(
      <Toggle onPressedChange={onPressedChange} presentation="label" pressed type="submit">
        Weekly
      </Toggle>,
    );
    const toggle = screen.getByRole("button", { name: "Weekly" });
    expect(toggle.classList.contains("px-3")).toBe(true);
    expect(toggle.getAttribute("type")).toBe("submit");
    fireEvent.click(toggle);
    expect(onPressedChange).toHaveBeenCalledWith(false);
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
  });
});

describe("Toggle label presentation", () => {
  afterEach(cleanup);

  it("renders a labelled aria-pressed button", () => {
    render(
      <Toggle presentation="label" pressed>
        Weekly
      </Toggle>,
    );
    expect(screen.getByRole("button", { name: "Weekly" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
  });
});
