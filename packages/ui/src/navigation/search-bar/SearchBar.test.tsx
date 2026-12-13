// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  afterEach(cleanup);

  it("offers a clear action only while the field has a value", () => {
    const onClear = vi.fn();
    const { rerender } = render(
      <SearchBar aria-label="Search projects" onChange={() => {}} onClear={onClear} value="" />,
    );
    expect(screen.queryByRole("button", { name: "Clear search" })).toBeNull();

    rerender(
      <SearchBar
        aria-label="Search projects"
        onChange={() => {}}
        onClear={onClear}
        value="Design system"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("searchbox", { name: "Search projects" })).toBeTruthy();
  });
  it("supports search without a category configuration", () => {
    const change = vi.fn();
    const { container } = render(
      <SearchBar
        aria-label="Search"
        layout="wide"
        onChange={(event) => change(event.currentTarget.value)}
        value=""
      />,
    );
    const field = screen.getByRole("searchbox", { name: "Search" });
    expect(container.querySelector('[data-slot="search-bar"]')?.getAttribute("data-state")).toBe(
      "idle",
    );
    expect(field.closest('[data-slot="search-bar"]')).toBeTruthy();
    expect(screen.queryByRole("group", { name: "Categories" })).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.change(field, { target: { value: "services" } });
    expect(change).toHaveBeenCalledWith("services");
  });

  it("uses the first category by default and supports selecting and resetting a filter", () => {
    const change = vi.fn();
    const reset = vi.fn();
    const { rerender } = render(
      <SearchBar
        aria-label="Search"
        categories={["All", "Media"]}
        layout="wide"
        onCategoryChange={change}
        readOnly
        value=""
      />,
    );
    expect(screen.getByRole("button", { name: "All" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Media" }));
    expect(change).toHaveBeenCalledWith("Media");
    rerender(
      <SearchBar
        aria-label="Search"
        categories={["All", "Media"]}
        layout="wide"
        onReset={reset}
        readOnly
        resultCount={2}
        selectedCategory="Media"
        value=""
      />,
    );
    expect(screen.getByRole("status").textContent).toContain("Media filter active");
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(reset).toHaveBeenCalledOnce();
  });

  it("can hide the result status while search is loading", () => {
    const { container } = render(
      <SearchBar
        aria-label="Search"
        layout="wide"
        loading
        readOnly
        showResultStatus={false}
        value=""
      />,
    );
    expect(container.querySelector('[data-slot="search-bar"]')?.getAttribute("aria-busy")).toBe(
      "true",
    );
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("keeps the plain field unframed and preserves native input props", () => {
    render(<SearchBar aria-label="Find" defaultValue="books" name="q" />);
    expect(screen.getByRole("searchbox").closest("search")?.getAttribute("data-layout")).toBeNull();
    expect(screen.getByRole("searchbox").getAttribute("name")).toBe("q");
  });

  it("announces loading and zero results without replacing the input", () => {
    const { rerender } = render(<SearchBar aria-label="Find" loading />);
    const field = screen.getByRole("searchbox");
    field.focus();
    expect(screen.getByRole("status").textContent).toBe("Searching…");
    rerender(<SearchBar aria-label="Find" layout="compact" resultCount={0} />);
    expect(screen.getByRole("searchbox")).toBe(field);
    expect(document.activeElement).toBe(field);
    expect(screen.getByRole("status").textContent).toContain("0 matching results");
  });
});
