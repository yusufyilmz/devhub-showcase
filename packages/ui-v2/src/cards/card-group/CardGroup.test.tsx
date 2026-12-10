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

  it("dims the cards that are not hovered in focus", () => {
    const { container } = render(<CardGroup group="focus">{["a", "b", "c"]}</CardGroup>);
    expect(container.querySelector("[data-slot='card-group']")?.className).toContain("opacity-70");
  });

  it("opens expandable rows from their own button", () => {
    render(
      <CardGroup
        defaultOpenId="one"
        group="expandable"
        items={[
          { content: "First notes", id: "one", title: "First" },
          { content: "Second notes", id: "two", title: "Second" },
        ]}
      />,
    );
    const second = screen.getByRole("button", { name: "Second" });
    const region = document.getElementById(second.getAttribute("aria-controls") ?? "");
    expect(screen.getByRole("button", { name: "First" }).getAttribute("aria-expanded")).toBe(
      "true",
    );
    expect(region?.hasAttribute("hidden")).toBe(true);

    fireEvent.click(second);
    expect(second.getAttribute("aria-expanded")).toBe("true");
    expect(region?.hasAttribute("hidden")).toBe(false);
  });
});
