import { beforeEach, describe, expect, it, vi } from "vitest";

import { createCatalogItem } from "@shared/mezatonline-lib/repositories/catalog-items";

import { saveItem } from "../../app/[locale]/(marketplace)/seller-items/actions";

vi.mock("@/app/auth/session", () => ({
  readVerifiedSession: async () => ({ client: {}, userId: "member" }),
}));
vi.mock("@shared/mezatonline-lib/repositories/catalog-items", async (importOriginal) => ({
  ...(await importOriginal()),
  createCatalogItem: vi.fn().mockResolvedValue({ data: null, error: null }),
}));

describe("seller draft classification", () => {
  beforeEach(() => vi.clearAllMocks());

  it.each([
    ["antiques-and-collectibles", "archaeological-material"],
    ["electronics", "furniture"],
    ["electronics", ""],
    ["", "phones"],
  ])("rejects category %s with subcategory %s before writing", async (category, subcategory) => {
    const form = new FormData();
    form.set("category", category);
    form.set("itemId", "61fd3d4d-e9ed-4e4a-9fc3-47b917e9f8cd");
    form.set("locale", "en");
    form.set("subcategory", subcategory);
    form.set("title", "Catalog test item");

    const result = await saveItem({ error: "" }, form);
    expect(result.error).toContain("choose a category and subcategory");
    expect(createCatalogItem).not.toHaveBeenCalled();
  });
});
