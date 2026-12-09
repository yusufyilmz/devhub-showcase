import type { Messages } from "@mezatonline/i18n";

export function ListingCategories({ labels }: { labels: Messages["listingPolicy"] }) {
  return (
    <h2 className="font-display text-2xl" id="listing-categories">
      {labels.categoryHeading}
    </h2>
  );
}
