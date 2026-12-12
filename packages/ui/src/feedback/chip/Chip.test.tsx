// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Chip } from "./Chip";

describe("Chip", () => {
  afterEach(cleanup);

  it("keeps a single padding and gap when overriding Tag spacing", () => {
    const { container } = render(<Chip className="gap-0 px-xs" label="Design" size="l" />);
    const chip = container.querySelector("[data-slot='tag']");
    const spacing = Array.from(chip?.classList ?? []).filter((name) => /^(gap|px)-/.test(name));
    expect(spacing).toEqual(["gap-0", "px-xs"]);
  });

  it("is selected by default", () => {
    render(<Chip label="Design" onClick={() => undefined} />);
    expect(screen.getByRole("button", { name: "Design" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
  });

  it("never underlines the label; selection shows as a filled chip and aria-pressed", () => {
    const { rerender } = render(<Chip label="Design" onClick={() => undefined} />);
    expect(screen.getByText("Design").classList.contains("underline")).toBe(false);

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
