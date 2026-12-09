"use client";

import Link from "next/link";

import type { CatalogListing } from "@shared/mezatonline-lib/repositories/auctions";
import { getListingSubcategory } from "@shared/mezatonline-lib/services/listing-policy";
import { formatMoney, formatTime } from "@shared/utils/format";
import { cn } from "cn";
import { ArrowUpRight, Clock3 } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { DecorativeIcon } from "../../components/decorative-icon";
import { RevealCard } from "../../components/reveal-card";
import { auctionStatusTone } from "../../components/status-indicator";
import { AuctionLikeButton } from "./like-button";
import { AuctionStatusIcon } from "./status-icon";

function AuctionFacts({
  listing,
  locale,
  messages,
  seller,
  status,
}: {
  listing: CatalogListing;
  locale: Locale;
  messages: Messages;
  seller: string | null;
  status: string;
}) {
  return (
    <div className="grid gap-1">
      <p className="m-0 text-sm font-medium">{status}</p>
      {seller ? <p className="m-0 text-sm wrap-anywhere text-muted-foreground">{seller}</p> : null}
      <strong className="text-lg tracking-tight wrap-anywhere tabular-nums">
        {formatMoney(listing.price_kurus, locale)}
      </strong>
      <p className="m-0 flex items-center gap-2 text-xs text-muted-foreground">
        <DecorativeIcon icon={Clock3} />
        <span>
          {messages.auction.ends} ·{" "}
          <time dateTime={listing.ends_at}>{formatTime(listing.ends_at, locale)}</time>
        </span>
      </p>
    </div>
  );
}

export function FeaturedAuctionBentoCard({
  canonical = false,
  cardIdPrefix = "featured-lot",
  className,
  listing,
  locale,
  messages,
  prominent = false,
}: {
  canonical?: boolean;
  cardIdPrefix?: string;
  className?: string;
  listing: CatalogListing;
  locale: Locale;
  messages: Messages;
  prominent?: boolean;
}) {
  const subcategory = getListingSubcategory(listing.category);
  const status =
    listing.auction_status === "open"
      ? messages.auction.openForBids
      : messages.auction[listing.auction_status];
  const categoryLine =
    subcategory &&
    `${messages.listingPolicy.categories[subcategory.category]} · ${messages.listingPolicy.subcategories[subcategory.id]}`;
  const lotHref = canonical
    ? `/${locale}/auctions/${listing.slug}`
    : `/${locale}?lot=${listing.slug}`;

  return (
    <RevealCard
      brief={categoryLine}
      className={cn(prominent && "min-h-[18rem]", className)}
      heading={
        <div className="grid gap-4">
          <div className="relative -mx-4 -mt-6 overflow-hidden border-b border-border/60 sm:-mt-8">
            <div
              className="grid aspect-[4/3] w-full place-items-center bg-muted px-4 text-center text-sm text-muted-foreground"
              data-slot="listing-media"
            >
              {messages.home.gallery.noImage}
            </div>
            <AuctionLikeButton
              className="absolute top-3 right-3"
              label={messages.marketplaceSaves.auction.add}
              pressedLabel={messages.marketplaceSaves.auction.remove}
            />
          </div>
          <div className="flex items-start gap-3">
            <AuctionStatusIcon label={status} tone={auctionStatusTone(listing.auction_status)} />
            <h3
              className={cn(
                "m-0 min-w-0 flex-1 wrap-anywhere text-balance",
                prominent ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.65rem]",
              )}
            >
              {listing.title}
            </h3>
            <Link
              aria-label={listing.title}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-border/80 bg-card text-brand-accent transition-[color,background-color,box-shadow] duration-theme ease-theme group-focus-within:bg-primary group-focus-within:text-primary-foreground group-has-[[data-expanded=true]]:bg-primary group-has-[[data-expanded=true]]:text-primary-foreground group-hover:bg-primary group-hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              href={lotHref}
            >
              <DecorativeIcon
                className="origin-center transition-transform duration-theme ease-theme motion-safe:group-focus-within:rotate-45 motion-safe:group-has-[[data-expanded=true]]:rotate-45 motion-safe:group-hover:rotate-45"
                icon={ArrowUpRight}
              />
            </Link>
          </div>
          <AuctionFacts
            listing={listing}
            locale={locale}
            messages={messages}
            seller={listing.seller_name}
            status={status}
          />
        </div>
      }
      hideToggle
      id={`${cardIdPrefix}-${listing.slug}`}
      pinOnDetailsClick
      title={listing.title}
    >
      <div className="grid gap-4 border-t border-border/60 pt-4">
        {categoryLine ? (
          <p className="m-0 text-xs leading-relaxed wrap-anywhere text-muted-foreground">
            {categoryLine}
          </p>
        ) : null}
      </div>
    </RevealCard>
  );
}
