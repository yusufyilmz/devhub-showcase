import Link from "next/link";

import type { CatalogListing } from "@shared/mezatonline-lib/repositories/auctions";
import { getListingSubcategory } from "@shared/mezatonline-lib/services/listing-policy";
import { formatMoney, formatTime } from "@shared/utils/format";
import { ArrowUpRight, Clock3 } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Card, CardContent, CardHeader } from "../../components/card";
import { DecorativeIcon } from "../../components/decorative-icon";
import { auctionStatusTone } from "../../components/status-indicator";
import { AuctionLikeButton } from "./like-button";
import { AuctionStatusIcon } from "./status-icon";

export function AuctionCard({
  canonical = false,
  listing,
  locale,
  messages,
  titleLevel = "h2",
}: {
  canonical?: boolean;
  listing: CatalogListing;
  locale: Locale;
  messages: Messages;
  titleLevel?: "h2" | "h3";
}) {
  const Heading = titleLevel;
  const subcategory = getListingSubcategory(listing.category);
  const status =
    listing.auction_status === "open"
      ? messages.auction.openForBids
      : messages.auction[listing.auction_status];

  return (
    <Card className="group relative min-w-0 gap-0 overflow-hidden py-0" interactive>
      <AuctionLikeButton
        className="absolute top-4 right-14 z-10"
        label={messages.marketplaceSaves.auction.add}
        pressedLabel={messages.marketplaceSaves.auction.remove}
      />
      <Link
        aria-label={listing.title}
        className="flex flex-col"
        href={
          canonical
            ? `/${locale}/auctions/${listing.slug}`
            : { pathname: `/${locale}`, query: { lot: listing.slug } }
        }
      >
        <CardHeader className="flex grow flex-col gap-3 bg-linear-to-br from-secondary/65 to-transparent px-5 pt-5 pb-4">
          <div className="flex items-start justify-end">
            <AuctionStatusIcon
              className="mr-auto"
              label={status}
              tone={auctionStatusTone(listing.auction_status)}
            />
            <span className="grid size-8 shrink-0 place-items-center rounded-full border bg-card text-brand-accent transition-[color,background-color,translate] duration-theme ease-theme group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:bg-primary group-focus-visible:text-primary-foreground motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
              <DecorativeIcon icon={ArrowUpRight} />
            </span>
          </div>
          {subcategory && (
            <p className="text-xs leading-relaxed wrap-anywhere text-muted-foreground">
              {messages.listingPolicy.categories[subcategory.category]} ·{" "}
              {messages.listingPolicy.subcategories[subcategory.id]}
            </p>
          )}
          <Heading className="font-display text-2xl leading-tight tracking-tight wrap-anywhere">
            {listing.title}
          </Heading>
          {listing.seller_name && (
            <p className="text-sm wrap-anywhere text-muted-foreground">{listing.seller_name}</p>
          )}
        </CardHeader>
        <CardContent className="grid gap-2 border-t px-5 py-4">
          <strong className="text-lg tracking-tight wrap-anywhere tabular-nums">
            {formatMoney(listing.price_kurus, locale)}
          </strong>
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <DecorativeIcon icon={Clock3} />
            <span>
              {messages.auction.ends} ·{" "}
              <time dateTime={listing.ends_at}>{formatTime(listing.ends_at, locale)}</time>
            </span>
          </p>
        </CardContent>
      </Link>
    </Card>
  );
}
