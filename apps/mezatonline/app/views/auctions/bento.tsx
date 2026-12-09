import type { CatalogListing } from "@shared/mezatonline-lib/repositories/auctions";
import { cn } from "cn";

import type { Locale, Messages } from "@mezatonline/i18n";

import { MasonryGrid } from "../../layout/grid/masonry-grid";
import { FeaturedAuctionBentoCard } from "./bento-card";

export function FeaturedAuctionsBento({
  canonical = false,
  cardIdPrefix = "featured-lot",
  layout = "masonry",
  listings,
  locale,
  messages,
  prominentFirst = true,
}: {
  canonical?: boolean;
  cardIdPrefix?: string;
  layout?: "grid" | "masonry";
  listings: CatalogListing[];
  locale: Locale;
  messages: Messages;
  prominentFirst?: boolean;
}) {
  const focusItemClassName =
    "min-w-0 motion-safe:transition-opacity motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-has-[[data-focus-card]:hover]/focus-cards:not-hover:opacity-75";
  const cards = listings.map((listing, index) => (
    <div className={focusItemClassName} data-focus-card="" key={listing.slug}>
      <FeaturedAuctionBentoCard
        canonical={canonical}
        cardIdPrefix={cardIdPrefix}
        className={layout === "grid" ? "h-full" : undefined}
        listing={listing}
        locale={locale}
        messages={messages}
        prominent={layout === "masonry" && prominentFirst && index === 0}
      />
    </div>
  ));

  if (layout === "grid") {
    return (
      <div
        className={cn(
          "group/focus-cards grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
          "[&_[data-slot=card]]:h-full",
        )}
      >
        {cards}
      </div>
    );
  }

  return (
    <MasonryGrid className="group/focus-cards" columns={3} gap="1.15rem">
      {cards}
    </MasonryGrid>
  );
}
