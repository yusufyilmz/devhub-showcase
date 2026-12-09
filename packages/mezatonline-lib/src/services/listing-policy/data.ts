export const listingCategories = [
  "antiques-and-collectibles",
  "clothing-and-accessories",
  "electronics",
  "home-and-living",
] as const;

export const listingSubcategories = [
  { category: "antiques-and-collectibles", id: "clocks-and-watches", review: "standard" },
  { category: "antiques-and-collectibles", id: "decorative-arts", review: "standard" },
  { category: "antiques-and-collectibles", id: "art-and-prints", review: "standard" },
  { category: "antiques-and-collectibles", id: "collectibles", review: "standard" },
  { category: "antiques-and-collectibles", id: "historic-paper", review: "documentation" },
  { category: "antiques-and-collectibles", id: "coins-and-medals", review: "documentation" },
  { category: "antiques-and-collectibles", id: "cultural-property", review: "documentation" },
  { category: "antiques-and-collectibles", id: "archaeological-material", review: "excluded" },
  { category: "clothing-and-accessories", id: "clothing", review: "standard" },
  { category: "clothing-and-accessories", id: "shoes", review: "standard" },
  { category: "clothing-and-accessories", id: "bags-and-accessories", review: "standard" },
  { category: "electronics", id: "phones", review: "standard" },
  { category: "electronics", id: "computers-and-tablets", review: "standard" },
  { category: "electronics", id: "audio-and-video", review: "standard" },
  { category: "home-and-living", id: "furniture", review: "standard" },
  { category: "home-and-living", id: "home-decor", review: "standard" },
  { category: "home-and-living", id: "kitchen-and-dining", review: "standard" },
] as const satisfies readonly {
  category: (typeof listingCategories)[number];
  id: string;
  review: "standard" | "documentation" | "excluded";
}[];

export const eligibleSubcategories = listingSubcategories.filter(
  ({ review }) => review !== "excluded",
);
