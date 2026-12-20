// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { type ItemCollectionEntry, ItemCollections } from "./ItemCollections";

// Embla and reduced-motion checks read browser layout APIs that jsdom does not provide.
class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal("IntersectionObserver", ObserverStub);
vi.stubGlobal("ResizeObserver", ObserverStub);
vi.stubGlobal(
  "matchMedia",
  vi.fn(() => ({ addEventListener() {}, matches: false, removeEventListener() {} })),
);

const items: ItemCollectionEntry[] = [
  { content: <p>Body one</p>, id: "one", title: "Design systems" },
  { content: <p>Body two</p>, id: "two", title: "Case study" },
];

describe("ItemCollections", () => {
  afterEach(cleanup);

  it("renders nothing without items", () => {
    const { container } = render(<ItemCollections items={[]} label="Work" />);

    expect(container.firstChild).toBeNull();
  });

  it("renders every item title in cards by default", () => {
    render(<ItemCollections items={items} label="Work" />);

    expect(screen.getByRole("region", { name: "Work" }).getAttribute("data-renderer")).toBe(
      "cards",
    );
    expect(screen.getByText("Design systems")).toBeTruthy();
    expect(screen.getByText("Body two")).toBeTruthy();
  });

  it("puts supplied gallery media ahead of the padded caption", () => {
    const item = { ...items[0]!, media: <span aria-label="Atlas artwork" role="img" /> };
    render(<ItemCollections items={[item]} label="Work" renderer="gallery" />);

    const card = screen.getByRole("article");
    expect(card.firstElementChild?.getAttribute("data-slot")).toBe("collection-media");
    expect(within(card).getByRole("img", { name: "Atlas artwork" })).toBeTruthy();
    expect(within(card).getByRole("heading", { name: item.title })).toBeTruthy();
  });

  it("numbers the steps in order", () => {
    render(<ItemCollections items={items} label="Process" renderer="steps" />);

    const list = screen.getByRole("list", { name: "Process" });
    const numbers = within(list)
      .getAllByRole("listitem")
      .map((step) => step.querySelector("span")?.textContent);
    expect(numbers).toEqual(["1", "2"]);
  });

  it("opens the first disclosure and keeps the others closed", () => {
    const { container } = render(
      <ItemCollections items={items} label="FAQ" renderer="accordion" />,
    );

    const triggers = within(container).getAllByRole("button");
    expect(triggers.map((t) => t.getAttribute("aria-expanded"))).toEqual(["true", "false"]);
  });

  it("switches the tab panel with the mouse and the arrow keys", async () => {
    render(<ItemCollections items={items} label="Projects" renderer="tabs" />);

    const first = screen.getByRole("tab", { name: "Design systems" });
    const second = screen.getByRole("tab", { name: "Case study" });
    expect(first.getAttribute("aria-selected")).toBe("true");

    fireEvent.keyDown(first, { key: "ArrowRight" });

    await waitFor(() => expect(second.getAttribute("aria-selected")).toBe("true"));
    expect(screen.getByRole("tabpanel").textContent).toBe("Body two");

    fireEvent.mouseDown(first, { button: 0 });
    expect(screen.getByRole("tabpanel").textContent).toBe("Body one");
  });

  it("wraps items in a carousel with its controls", () => {
    render(<ItemCollections items={items} label="Highlights" renderer="carousel" />);

    expect(screen.getByRole("region", { name: "Highlights" })).toBeTruthy();
    expect(screen.getByText("Body one")).toBeTruthy();
  });

  it("keeps entry metadata, status and actions when switching layouts", () => {
    const entries = [
      {
        ...items[0]!,
        actions: <button type="button">Edit</button>,
        metadata: "/design",
        status: "Draft",
      },
    ];
    const view = render(
      <ItemCollections items={entries} label="Services" presentation="entries-grid" />,
    );
    expect(screen.getByText("Draft")).toBeTruthy();
    const action = screen.getByRole("button", { name: "Edit" });
    view.rerender(
      <ItemCollections items={entries} label="Services" presentation="entries-stack" />,
    );
    expect(screen.getByRole("button", { name: "Edit" })).toBe(action);
    expect(screen.getByText("/design")).toBeTruthy();
    expect(screen.getByRole("region").dataset.presentation).toBe("entries-stack");
  });
});
