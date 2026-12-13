// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import CatalogRoute from "../../app/[locale]/(marketplace)/auctions/page";
import { chooseOption, openOptions } from "./select-field.mjs";

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock("@shared/mezatonline-lib/db/server", () => ({
  supabaseServer: async () => ({ rpc }),
}));

async function renderCatalog(searchParams = {}) {
  render(
    await CatalogRoute({
      params: Promise.resolve({ locale: "en" }),
      searchParams: Promise.resolve(searchParams),
    }),
  );
}

function showFilters() {
  const dialog = document.querySelector("dialog");
  // JSDOM exposes the dialog state but does not implement modal activation.
  dialog.showModal = () => {
    dialog.open = true;
  };
  fireEvent.click(screen.getByRole("button", { name: "Filters" }));
  return within(screen.getByRole("dialog", { name: "Filters" }));
}

describe("buyer catalog", () => {
  beforeEach(() => {
    rpc.mockReset();
    rpc.mockResolvedValue({ data: [], error: null });
  });

  afterEach(cleanup);

  it("selects the parent when choosing a child first and clears it when changing parent", async () => {
    await renderCatalog();
    const filters = showFilters();
    const category = filters.getByLabelText("Category", { exact: true });
    const subcategory = filters.getByLabelText("Subcategory", { exact: true });
    expect(subcategory.disabled).toBe(false);
    expect(within(openOptions(subcategory)).getByRole("option", { name: "Phones" })).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });

    chooseOption(subcategory, "phones");
    expect(category.value).toBe("electronics");
    expect(subcategory.value).toBe("phones");
    expect(
      within(openOptions(subcategory)).queryByRole("option", { name: "Furniture" }),
    ).toBeNull();
    fireEvent.keyDown(document, { key: "Escape" });

    chooseOption(category, "home-and-living");
    expect(subcategory.value).toBe("");
    expect(
      within(openOptions(subcategory)).getByRole("option", { name: "Furniture" }),
    ).toBeTruthy();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(new FormData(category.form).get("category")).toBe("home-and-living");
    expect(new FormData(category.form).get("subcategory")).toBe("");
    chooseOption(category, "__all__");
    expect(new FormData(category.form).get("category")).toBe("");
    expect(category.textContent).toMatch(/all categories/i);
  });

  it.each([
    [{ category: "electronics" }, "electronics", ""],
    [{ subcategory: "phones" }, "electronics", "phones"],
    [{ category: "clocks-and-watches" }, "antiques-and-collectibles", "clocks-and-watches"],
  ])("restores the category selection for %j", async (filters, category, subcategory) => {
    await renderCatalog(filters);
    expect(screen.getByLabelText("Category", { exact: true }).value).toBe(category);
    expect(screen.getByLabelText("Subcategory", { exact: true }).value).toBe(subcategory);
    expect(rpc).toHaveBeenCalledWith(
      "discover_approved_auctions",
      expect.objectContaining({ category_filter: subcategory || category }),
    );
  });

  it("preserves all submitted filters in pagination links", async () => {
    rpc.mockResolvedValue({
      data: Array.from({ length: 25 }, (_, index) => ({
        auction_status: "open",
        category: "phones",
        ends_at: "2026-12-01T12:00:00Z",
        price_kurus: 3000,
        seller_name: "Pilot seller",
        slug: `phone-${index}`,
        title: `Phone ${index}`,
      })),
      error: null,
    });
    const filters = {
      category: "electronics",
      lot: "clock",
      page: "1",
      price: "30",
      q: "Phone",
      seller: "Pilot",
      sort: "price_desc",
      status: "open",
      subcategory: "phones",
    };
    await renderCatalog(filters);
    expect(rpc).toHaveBeenCalledWith("discover_approved_auctions", {
      auction_filter: "open",
      category_filter: "phones",
      ending_only: false,
      max_price: 3000,
      page_index: 1,
      search_text: "Phone",
      seller_filter: "Pilot",
      sort_order: "price_desc",
    });
    expect(screen.getByRole("link", { name: "Phone 23" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Phone 24" })).toBeNull();
    const sort = screen.getByLabelText("Sort by");
    expect(new FormData(sort.form).get("sort")).toBe("price_desc");
    expect(screen.getByRole("button", { name: "Apply sort" }).form).toBe(sort.form);
    chooseOption(sort, "newest");
    expect(new FormData(sort.form).get("sort")).toBe("newest");
    const pagination = within(screen.getByRole("navigation", { name: "Catalog pages" }));
    for (const [label, page] of [
      ["Previous page", "0"],
      ["Next page", "2"],
    ]) {
      expect(
        Object.fromEntries(
          new URL(pagination.getByRole("link", { name: label }).href).searchParams,
        ),
      ).toEqual({ ...filters, ending: "", page });
    }
    const reset = new URL(showFilters().getByRole("link", { name: "Clear filters" }).href);
    expect(Object.fromEntries(reset.searchParams)).toEqual({ lot: "clock" });
    const homeCategory = new URL(screen.getByRole("link", { name: "Home & Living" }).href);
    expect(homeCategory.searchParams.has("page")).toBe(false);
    expect(homeCategory.searchParams.get("category")).toBe("home-and-living");
    expect(homeCategory.searchParams.get("subcategory")).toBe("");
    expect(homeCategory.searchParams.get("q")).toBe("Phone");
  });

  it("shows a distinct empty state when a successful query finds no auctions", async () => {
    await renderCatalog({ q: "no matching auctions" });
    expect(screen.getByText("No published auctions match these filters.")).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("shows a catalog error without claiming that no auctions matched", async () => {
    rpc.mockResolvedValue({ data: null, error: { message: "Request failed" } });
    await renderCatalog();
    expect(screen.getByRole("alert").textContent).toContain("The catalog could not be loaded.");
    expect(screen.queryByText("No published auctions match these filters.")).toBeNull();
  });

  it("skips discovery when the maximum price is invalid", async () => {
    await renderCatalog({ page: "1", price: "invalid" });
    expect(rpc).not.toHaveBeenCalled();
    expect(screen.getByRole("alert").textContent).toContain("Enter a valid maximum price in TL.");
    expect(screen.queryByText("No published auctions match these filters.")).toBeNull();
    expect(screen.queryByRole("navigation", { name: "Catalog pages" })).toBeNull();
  });
});
