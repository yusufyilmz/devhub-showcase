// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CardGroup } from "./CardGroup";

afterEach(cleanup);

describe("CardGroup", () => {
  it("lays metrics out as an even grid and tags the variant", () => {
    const { container } = render(<CardGroup group="metrics">{["a", "b"]}</CardGroup>);
    const group = container.querySelector("[data-slot='card-group']");
    expect(group?.getAttribute("data-group")).toBe("metrics");
    expect(group?.className).toContain("grid");
  });

  it("gives the first card two columns in focus", () => {
    const { container } = render(<CardGroup group="focus">{["a", "b", "c"]}</CardGroup>);
    expect(container.querySelector("[data-slot='card-group']")?.className).toContain(
      "[&>*:first-child]:md:col-span-2",
    );
  });

  it("folds expandable cards behind a toggle that reports aria-expanded", () => {
    render(<CardGroup group="expandable">{["First", "Second"]}</CardGroup>);
    const toggle = screen.getByRole("button", { name: "Show more" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    const region = document.getElementById(toggle.getAttribute("aria-controls") ?? "");
    expect(region?.hasAttribute("hidden")).toBe(true);

    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("button", { name: "Show less" })).toBeTruthy();
    expect(region?.hasAttribute("hidden")).toBe(false);
  });

  it("does not render a toggle when there is only one expandable card", () => {
    render(<CardGroup group="expandable">{["Only"]}</CardGroup>);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
