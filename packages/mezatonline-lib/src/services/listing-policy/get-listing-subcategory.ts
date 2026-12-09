import { eligibleSubcategories } from "./data";

export function getListingSubcategory(id: unknown) {
  return eligibleSubcategories.find((subcategory) => subcategory.id === id);
}
