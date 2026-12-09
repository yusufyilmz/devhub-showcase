import { getListingSubcategory, listingCategories } from "../listing-policy";
import { sorts, statuses } from "./constants";
import type { CatalogQuery } from "./types";

function text(value: CatalogQuery[string]) {
  return typeof value === "string" ? value.trim().slice(0, 120) : "";
}

export function readCatalogQuery(input: CatalogQuery) {
  const legacySubcategory = getListingSubcategory(input.category);
  const candidate = getListingSubcategory(input.subcategory) ?? legacySubcategory;
  const category =
    listingCategories.find((id) => id === input.category) ??
    legacySubcategory?.category ??
    candidate?.category ??
    "";
  const subcategory = candidate?.category === category ? candidate.id : "";
  const status = statuses.find((value) => value === input.status) ?? "";
  const sort = sorts.find((value) => value === input.sort) ?? "ending";
  const page = text(input.page);
  const query = {
    category,
    price: text(input.price),
    q: text(input.q),
    seller: text(input.seller),
    sort,
    status,
    subcategory,
  };
  const price = /^(\d{1,10})(?:[.,](\d{1,2}))?$/.exec(query.price);
  return {
    invalidPrice: !!query.price && !price,
    query,
    values: {
      auction_filter: status,
      category_filter: subcategory || category,
      max_price: price ? Number(price[1]) * 100 + Number((price[2] ?? "").padEnd(2, "0")) : null,
      page_index: /^\d{1,3}$/.test(page) ? Number(page) : 0,
      search_text: query.q,
      seller_filter: query.seller,
      sort_order: sort,
    },
  };
}
