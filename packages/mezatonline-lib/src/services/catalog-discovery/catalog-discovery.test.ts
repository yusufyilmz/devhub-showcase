import { describe, expect, it } from "vitest";

import { readCatalogQuery } from "./read-catalog-query";

describe("catalog category filters", () => {
  it("uses a parent category when no subcategory is selected", () => {
    expect(readCatalogQuery({ category: "electronics" }).values.category_filter).toBe(
      "electronics",
    );
  });

  it("uses the subcategory within the selected parent", () => {
    const result = readCatalogQuery({ category: "electronics", subcategory: "phones" });
    expect(result.query).toMatchObject({ category: "electronics", subcategory: "phones" });
    expect(result.values.category_filter).toBe("phones");
  });

  it("drops a subcategory that belongs to another parent", () => {
    const result = readCatalogQuery({ category: "electronics", subcategory: "furniture" });
    expect(result.query.subcategory).toBe("");
    expect(result.values.category_filter).toBe("electronics");
  });

  it("preserves old links that passed a subcategory in the category parameter", () => {
    const result = readCatalogQuery({ category: "clocks-and-watches" });
    expect(result.query).toMatchObject({
      category: "antiques-and-collectibles",
      subcategory: "clocks-and-watches",
    });
    expect(result.values.category_filter).toBe("clocks-and-watches");
  });
});
