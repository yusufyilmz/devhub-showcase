// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ContentTabs } from "./ContentTabs";

afterEach(cleanup);

const items = [
  { content: "Research notes", id: "research", title: "Research" },
  { content: "Product notes", id: "product", title: "Product" },
  { content: "Systems notes", id: "systems", title: "Systems" },
];

function selectedTitle() {
  return screen.getAllByRole("tab").find((tab) => tab.getAttribute("aria-selected") === "true")
    ?.textContent;
}

describe("ContentTabs", () => {
  it("selects the first tab by default and shows only its panel", () => {
    render(<ContentTabs items={items} label="Work areas" />);

    expect(selectedTitle()).toBe("Research");
    expect(screen.getByRole("tabpanel", { name: "Research" }).hasAttribute("hidden")).toBe(false);
    expect(
      screen.getByText("Product notes").closest("[role=tabpanel]")?.hasAttribute("hidden"),
    ).toBe(true);
  });

  it("selects a tab when it is clicked", () => {
    render(<ContentTabs items={items} label="Work areas" />);

    fireEvent.click(screen.getByRole("tab", { name: "Systems" }));

    expect(selectedTitle()).toBe("Systems");
  });

  it("moves selection with the arrow, Home and End keys", () => {
    render(<ContentTabs defaultSelectedId="product" items={items} label="Work areas" />);

    const tablist = screen.getByRole("tablist");
    const tab = (name: string) => screen.getByRole("tab", { name });

    fireEvent.keyDown(tab("Product"), { key: "ArrowRight" });
    expect(selectedTitle()).toBe("Systems");

    fireEvent.keyDown(tab("Systems"), { key: "ArrowRight" });
    expect(selectedTitle()).toBe("Research");

    fireEvent.keyDown(tab("Research"), { key: "End" });
    expect(selectedTitle()).toBe("Systems");

    fireEvent.keyDown(tab("Systems"), { key: "Home" });
    expect(selectedTitle()).toBe("Research");
    expect(tablist).toBeTruthy();
  });

  it("renders nothing without items", () => {
    const { container } = render(<ContentTabs items={[]} label="Work areas" />);

    expect(container.querySelector("section")).toBeNull();
  });
});
