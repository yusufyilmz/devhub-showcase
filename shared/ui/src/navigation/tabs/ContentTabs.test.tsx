// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ContentTabs } from "./ContentTabs";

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
  afterEach(cleanup);

  it("allows narrow tab labels to wrap instead of truncating them", () => {
    const design = { content: "Notes", id: "design", title: "Design systems" };
    render(<ContentTabs items={[design]} label="Work areas" />);
    const label = screen.getByText("Design systems");
    expect(label.classList).toContain("whitespace-normal");
    expect(label.classList).not.toContain("truncate");
  });

  it("keeps the active panel heading and description separate from the trigger label", () => {
    render(
      <ContentTabs
        items={[
          {
            content: "Research notes",
            description: "Make a confident start.",
            heading: "Design research",
            id: "research",
            title: "Research",
          },
        ]}
        label="Work areas"
      />,
    );
    expect(screen.getByRole("tab", { name: "Research" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Design research" })).toBeTruthy();
    expect(screen.getByRole("tabpanel").textContent).toContain("Make a confident start.");
  });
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

    fireEvent.mouseDown(screen.getByRole("tab", { name: "Systems" }), { button: 0 });

    expect(selectedTitle()).toBe("Systems");
  });

  it("moves selection with the arrow, Home and End keys", async () => {
    render(<ContentTabs defaultSelectedId="product" items={items} label="Work areas" />);

    const tablist = screen.getByRole("tablist");
    const tab = (name: string) => screen.getByRole("tab", { name });

    fireEvent.keyDown(tab("Product"), { key: "ArrowRight" });
    await waitFor(() => expect(selectedTitle()).toBe("Systems"));

    fireEvent.keyDown(tab("Systems"), { key: "ArrowRight" });
    await waitFor(() => expect(selectedTitle()).toBe("Research"));

    fireEvent.keyDown(tab("Research"), { key: "End" });
    await waitFor(() => expect(selectedTitle()).toBe("Systems"));

    fireEvent.keyDown(tab("Systems"), { key: "Home" });
    await waitFor(() => expect(selectedTitle()).toBe("Research"));
    expect(tablist).toBeTruthy();
  });

  it("renders nothing without items", () => {
    const { container } = render(<ContentTabs items={[]} label="Work areas" />);

    expect(container.querySelector("section")).toBeNull();
  });

  it("keeps the active ID after reorder and falls back when removed", () => {
    const { rerender } = render(
      <ContentTabs defaultSelectedId="product" items={items} label="Work" />,
    );
    rerender(<ContentTabs items={[items[1]!, items[0]!]} label="Work" />);
    expect(selectedTitle()).toBe("Product");
    rerender(<ContentTabs items={items.slice(2)} label="Work" />);
    expect(selectedTitle()).toBe("Systems");
  });
  it("respects the host selection and disabled tabs", () => {
    const changes: string[] = [];
    render(
      <ContentTabs
        items={items.map((item) => ({ ...item, disabled: item.id === "product" }))}
        label="Work"
        onSelectedIdChange={(id) => changes.push(id)}
        selectedId="systems"
      />,
    );
    expect(screen.getByRole("tab", { name: "Product" }).hasAttribute("disabled")).toBe(true);
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Research" }), { button: 0 });
    expect(changes).toEqual(["research"]);
    expect(selectedTitle()).toBe("Systems");
  });
});
