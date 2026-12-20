// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { LibraryPicker } from "./index";

const items = [
  { content: "Watercolors", id: "art", title: "Artwork" },
  {
    content: "Poetry",
    description: "First editions",
    id: "books",
    previewLabel: "Selected books",
    title: "Books",
  },
];

describe("LibraryPicker", () => {
  afterEach(cleanup);

  it("filters by description, preserves the preview, and handles empty results", () => {
    render(
      <LibraryPicker
        emptyMessage="No lots found"
        filterLabel="Search lots"
        items={items}
        resultsLabel="Lots"
      />,
    );
    const search = screen.getByRole("searchbox", { name: "Search lots" });
    fireEvent.change(search, { target: { value: "  EDITIONS " } });
    expect(screen.queryByRole("button", { name: "Artwork" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Books First editions" }));
    fireEvent.change(search, { target: { value: "watches" } });
    expect(screen.getByRole("status").textContent).toBe("No lots found");
    expect(
      within(screen.getByRole("region", { name: "Selected books" })).getByText("Poetry"),
    ).toBeTruthy();
    fireEvent.change(search, { target: { value: "" } });
    expect(
      screen.getByRole("button", { name: "Books First editions" }).getAttribute("aria-pressed"),
    ).toBe("true");
  });

  it("supports an editor with an initial item and no search field", () => {
    render(
      <LibraryPicker
        initialSelection="books"
        items={items}
        mode="editor"
        resultsLabel="Edit lots"
      />,
    );
    expect(screen.queryByRole("searchbox")).toBeNull();
    expect(screen.getByText("Poetry")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Artwork" }));
    expect(screen.getByRole("region", { name: "Artwork" }).textContent).toBe("Watercolors");
  });
});
