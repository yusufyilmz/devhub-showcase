import Link from "next/link";

import type { SupabaseBrowserConfig } from "@shared/mezatonline-lib/db/browser";
import type {
  AuctionSaveState,
  AuctionWatchState,
} from "@shared/mezatonline-lib/repositories/marketplace-saves";
import type { SellerReputation as Reputation } from "@shared/mezatonline-lib/repositories/seller-reputation";
import type { Auction } from "@shared/mezatonline-lib/services/auction";
import { getListingSubcategory } from "@shared/mezatonline-lib/services/listing-policy";
import { formatMoney, formatTime } from "@shared/utils/format";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Badge } from "../../components/badge";
import { Banner } from "../../components/banner";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../components/breadcrumb";
import { Card, CardContent, CardHeader } from "../../components/card";
import { PageTitle, ShellLayout } from "../../layout/page/shell-layout";
import { AuctionPanel } from "../auction/auction-panel";
import { AuctionWatchControl } from "../auctions/watch-control";
import {
  type MarketplaceSaveAction,
  MarketplaceSaveForm,
} from "../marketplace/marketplace-save-form";
import { SellerReputation } from "../profile/seller-reputation";
import type { PlaceOfferAction } from "../types/form-actions";
import { LotGallery } from "./lot-gallery";

const lotGridClassName =
  "grid items-start gap-[22px] min-[721px]:grid-cols-[minmax(0,1.52fr)_minmax(340px,1fr)] min-[881px]:gap-8";
const sectionTitleClassName = "font-display text-[1.65rem] leading-tight tracking-[-0.028em]";

function LotHeading({
  auction,
  canonical,
  locale,
  messages,
}: {
  auction: Auction;
  canonical: boolean;
  locale: Locale;
  messages: Messages;
}) {
  const home = messages.home;
  const listing = auction.listing;
  const subcategory = listing ? getListingSubcategory(listing.category) : undefined;
  const catalogPath = `/${locale}/${canonical ? "auctions" : "catalog"}`;

  return (
    <div className="mb-6 grid gap-3 border-b pb-5 sm:mb-8 sm:pb-6">
      <Breadcrumb aria-label={home.lotBreadcrumb}>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={catalogPath}>{messages.catalog.title}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          {subcategory && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link
                    href={{
                      pathname: catalogPath,
                      query: { category: subcategory.category },
                    }}
                  >
                    {messages.listingPolicy.categories[subcategory.category]}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link
                    href={{
                      pathname: catalogPath,
                      query: {
                        category: subcategory.category,
                        subcategory: subcategory.id,
                      },
                    }}
                  >
                    {messages.listingPolicy.subcategories[subcategory.id]}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </>
          )}
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="wrap-anywhere">{auction.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <PageTitle>{auction.title}</PageTitle>
      {listing?.sellerName && (
        <p className="text-sm wrap-anywhere text-muted-foreground">
          {listing.sellerUsername ? (
            <Link
              className="rounded-sm underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              href={`/${locale}/${listing.sellerUsername}`}
            >
              {home.listedBy.replace("{seller}", listing.sellerName)}
            </Link>
          ) : (
            home.listedBy.replace("{seller}", listing.sellerName)
          )}
        </p>
      )}
    </div>
  );
}

function AuctionSaveControls({
  action,
  auctionId,
  error,
  labels,
  likeCount,
  locale,
  lot,
  reputation,
  reputationLabels,
  state,
  watch,
}: {
  action: MarketplaceSaveAction;
  auctionId: string;
  error?: string;
  labels: Messages["marketplaceSaves"];
  likeCount?: number;
  locale: Locale;
  lot: string;
  reputation?: Reputation | null;
  reputationLabels: Messages["sellerReputation"];
  state: AuctionSaveState | null;
  watch?: AuctionWatchState | null;
}) {
  return (
    <>
      {reputation && (
        <div className="mb-4">
          <SellerReputation labels={reputationLabels} locale={locale} reputation={reputation} />
        </div>
      )}
      {error && (
        <Banner role="alert" variant="destructive">
          {error}
        </Banner>
      )}
      {likeCount !== undefined && (
        <p className="mb-2 text-sm text-muted-foreground tabular-nums">
          {labels.likeCount.replace("{count}", likeCount.toLocaleString(locale))}
        </p>
      )}
      {state && (
        <div className="mb-5 flex flex-wrap gap-2">
          <MarketplaceSaveForm
            action={action}
            enabled={!state.saved}
            kind="auction"
            label={state.saved ? labels.auction.remove : labels.auction.add}
            locale={locale}
            lot={lot}
            target={auctionId}
          />
          {state.seller_id && (
            <MarketplaceSaveForm
              action={action}
              enabled={!state.following}
              kind="seller"
              label={state.following ? labels.seller.remove : labels.seller.add}
              locale={locale}
              lot={lot}
              target={state.seller_id}
            />
          )}
        </div>
      )}
      {watch && (
        <div className="mb-5">
          <AuctionWatchControl
            action={action}
            labels={labels.watch}
            locale={locale}
            lot={lot}
            watch={watch}
          />
        </div>
      )}
    </>
  );
}

export function LotPage({
  auction,
  auctionError,
  buyerId,
  canonical = false,
  dbUnavailable,
  likeCount,
  locale,
  lot,
  messages,
  photos,
  placeOffer,
  realtimeConfig,
  reputation,
  saveAction,
  saveError,
  saveState,
  watch,
}: {
  auction: Auction | null;
  auctionError: boolean;
  buyerId: string | undefined;
  canonical?: boolean;
  dbUnavailable: boolean;
  likeCount?: number;
  locale: Locale;
  lot: string;
  messages: Messages;
  photos: string[];
  placeOffer: PlaceOfferAction;
  realtimeConfig?: SupabaseBrowserConfig | null;
  reputation?: Reputation | null;
  saveAction: MarketplaceSaveAction;
  saveError?: string;
  saveState: AuctionSaveState | null;
  watch?: AuctionWatchState | null;
}) {
  const home = messages.home;

  return (
    <ShellLayout>
      {auction ? (
        <>
          <LotHeading auction={auction} canonical={canonical} locale={locale} messages={messages} />
          <AuctionSaveControls
            action={saveAction}
            auctionId={auction.id}
            error={saveError}
            labels={messages.marketplaceSaves}
            likeCount={likeCount}
            locale={locale}
            lot={lot}
            reputation={reputation}
            reputationLabels={messages.sellerReputation}
            state={saveState}
            watch={watch}
          />
          <div className={lotGridClassName}>
            <div className="grid min-w-0 gap-5">
              <LotGallery labels={home.gallery} photos={photos} title={auction.title} />
              <Card asChild className="gap-3">
                <section>
                  <CardHeader>
                    <h2 className={sectionTitleClassName}>{home.aboutLot}</h2>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed wrap-anywhere text-muted-foreground">
                      {auction.description}
                    </p>
                  </CardContent>
                </section>
              </Card>
            </div>
            <div className="grid min-w-0 gap-5">
              <div className="max-[720px]:sticky max-[720px]:bottom-0 max-[720px]:z-20 max-[720px]:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                <AuctionPanel
                  auction={auction}
                  buyerId={buyerId}
                  key={`${auction.id}:${buyerId ?? "guest"}`}
                  locale={locale}
                  messages={messages}
                  placeOffer={placeOffer}
                  realtimeConfig={realtimeConfig}
                  slug={lot}
                />
              </div>
              <Card asChild className="gap-3">
                <section>
                  <CardHeader>
                    <h2 className={`${sectionTitleClassName} flex flex-wrap items-center gap-2`}>
                      {home.bidHistory}
                      <Badge className="font-body tabular-nums" variant="secondary">
                        {auction.bidCount}
                      </Badge>
                    </h2>
                  </CardHeader>
                  <CardContent>
                    {auction.bids.length ? (
                      <ol className="divide-y">
                        {auction.bids.map((bid) => (
                          <li
                            className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3 text-sm first:pt-0 last:pb-0"
                            key={bid.amountKurus}
                          >
                            <strong>{formatMoney(bid.amountKurus, locale)}</strong>
                            <time className="text-muted-foreground" dateTime={bid.placedAt}>
                              {formatTime(bid.placedAt, locale)}
                            </time>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="leading-relaxed text-muted-foreground">{home.noBids}</p>
                    )}
                  </CardContent>
                </section>
              </Card>
            </div>
          </div>
        </>
      ) : (
        <Card asChild className="gap-3 bg-linear-to-br from-secondary/65 to-card">
          <section>
            <CardHeader>
              <PageTitle>{home.pilotTitle}</PageTitle>
            </CardHeader>
            <CardContent>
              <p
                className="text-muted-foreground"
                role={auctionError || dbUnavailable ? "alert" : undefined}
              >
                {dbUnavailable
                  ? home.unavailableDb
                  : auctionError
                    ? home.lotLoadFailed
                    : home.noLot}
              </p>
            </CardContent>
          </section>
        </Card>
      )}
    </ShellLayout>
  );
}
