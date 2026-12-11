// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Chip } from "./Chip";

describe("Chip", () => {
  afterEach(cleanup);

  it("is selected by default", () => {
    render(<Chip label="Design" onClick={() => undefined} />);
    expect(screen.getByRole("button", { name: "Design" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
  });

  it("uses a visible non-colour cue only while selected", () => {
    const { rerender } = render(<Chip label="Design" onClick={() => undefined} />);
    expect(screen.getByText("Design").classList.contains("underline")).toBe(true);

    rerender(<Chip label="Design" onClick={() => undefined} selected={false} />);
    expect(screen.getByText("Design").classList.contains("underline")).toBe(false);
    expect(screen.getByRole("button", { name: "Design" }).getAttribute("aria-pressed")).toBe(
      "false",
    );
  });

  it("shows the focus ring only when focused", () => {
    const { container, rerender } = render(<Chip focused label="Design" />);
    const tag = container.querySelector("[data-slot='tag']") as HTMLElement;
    expect(tag.classList.contains("ring-2")).toBe(true);
    rerender(<Chip label="Design" />);
    expect(tag.classList.contains("ring-2")).toBe(false);
  });
});
