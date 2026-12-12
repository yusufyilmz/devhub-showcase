// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SearchFilterToolbar } from "./SearchFilterToolbar";

describe("SearchFilterToolbar", () => {
  afterEach(cleanup);

  it("supports search without a category configuration", () => {
    const change = vi.fn();
    const { container } = render(<SearchFilterToolbar onQueryChange={change} query="" />);
    const field = screen.getByRole("searchbox", { name: "Search" });
    expect(
      container.querySelector('[data-slot="search-filter-toolbar"]')?.getAttribute("data-state"),
    ).toBe("idle");
    expect(field.closest('[data-slot="search-field"]')).toBeTruthy();
    expect(screen.queryByRole("group", { name: "Categories" })).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.change(field, { target: { value: "services" } });
    expect(change).toHaveBeenCalledWith("services");
  });

  it("uses the first category by default and supports selecting and resetting a filter", () => {
    const change = vi.fn();
    const reset = vi.fn();
    const { rerender } = render(
      <SearchFilterToolbar categories={["All", "Media"]} onCategoryChange={change} query="" />,
    );
    expect(screen.getByRole("button", { name: "All" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Media" }));
    expect(change).toHaveBeenCalledWith("Media");
    rerender(
      <SearchFilterToolbar
        categories={["All", "Media"]}
        onReset={reset}
        query=""
        resultCount={2}
        selectedCategory="Media"
      />,
    );
    expect(screen.getByRole("status").textContent).toContain("Media filter active");
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(reset).toHaveBeenCalledOnce();
  });

  it("can hide the result status while search is loading", () => {
    const { container } = render(<SearchFilterToolbar loading query="" showResultStatus={false} />);
    expect(
      container.querySelector('[data-slot="search-filter-toolbar"]')?.getAttribute("aria-busy"),
    ).toBe("true");
    expect(screen.queryByRole("status")).toBeNull();
  });
});
