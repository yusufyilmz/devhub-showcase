import Link from "next/link";

import type { PublicMemberItem } from "@shared/mezatonline-lib/repositories/catalog-items";
import type { AuctionWatchState } from "@shared/mezatonline-lib/repositories/marketplace-saves";
import type { SellerReputation as Reputation } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { getListingSubcategory } from "@shared/mezatonline-lib/services/listing-policy";
import { Gavel, Store } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { DecorativeIcon } from "../../components/decorative-icon";
import { ViewEmptyState } from "../../components/view-empty-state";
import { HeaderLink } from "../../layout/header/header-link";
import { ShellLayout } from "../../layout/page/shell-layout";
import { AuctionWatchControl } from "../auctions/watch-control";
import { LotGallery } from "../home/lot-gallery";
import { MemberEngagement, type MemberEngagementProps } from "../marketplace/member-engagement";
import { SellerReputation } from "./seller-reputation";

type ItemAccess = "private" | "public" | "unavailable";

function RestrictedItem({
  access,
  labels,
}: {
  access: Exclude<ItemAccess, "public">;
  labels: Messages["memberItem"];
}) {
  return (
    <ViewEmptyState
      description={access === "private" ? labels.privateBody : labels.unavailableBody}
      title={access === "private" ? labels.privateTitle : labels.unavailableTitle}
    />
  );
}

function ItemSummary({
  engagement,
  item,
  labels,
  locale,
  lot,
  messages,
  username,
  watch,
}: {
  engagement?: MemberEngagementProps;
  item: PublicMemberItem;
  labels: Messages["memberItem"];
  locale: Locale;
  lot: string;
  messages: Messages;
  username: string;
  watch?: AuctionWatchState | null;
}) {
  const classification = getListingSubcategory(item.category);
  const policy = messages.listingPolicy;
  return (
    <div className="grid min-w-0 content-start gap-4">
      <HeaderLink href={`/${locale}/${username}`}>
        {labels.listedBy} @{username}
      </HeaderLink>
      <dl className="grid gap-3 sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground text-sm">{labels.category}</dt>
          <dd className="wrap-anywhere">
            {classification ? policy.categories[classification.category] : item.category}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground text-sm">{labels.subcategory}</dt>
          <dd className="wrap-anywhere">
            {classification ? policy.subcategories[classification.id] : item.category}
          </dd>
        </div>
      </dl>
      <p className="text-sm" role="status">
        <span className="font-medium">{labels.status}. </span>
        {labels.statusBody}
      </p>
      <section aria-labelledby="member-item-description" className="grid gap-2">
        <h2 className="font-display text-xl" id="member-item-description">
          {labels.description}
        </h2>
        <p className="max-w-prose whitespace-pre-line wrap-break-word">
          {item.description || labels.descriptionEmpty}
        </p>
      </section>
      {item.auctionSlug ? (
        <div className="grid gap-3 rounded-2xl border bg-secondary/35 p-4">
          <p>{labels.auctionOpen}</p>
          <Button asChild className="min-h-11 justify-self-start">
            <Link href={`/${locale}/auctions/${item.auctionSlug}`}>
              <DecorativeIcon icon={Gavel} />
              {messages.memberStore.openAuction}
            </Link>
          </Button>
          {watch && engagement ? (
            <AuctionWatchControl
              action={engagement.action}
              labels={messages.marketplaceSaves.watch}
              locale={locale}
              lot={lot}
              watch={watch}
            />
          ) : null}
        </div>
      ) : (
        <p>{labels.auctionClosed}</p>
      )}
      {engagement ? (
        <MemberEngagement
          {...engagement}
          kind="item"
          labels={messages.marketplaceSaves}
          locale={locale}
          lot={lot}
        />
      ) : null}
    </div>
  );
}

export function MemberItemPage({
  access = "public",
  engagement,
  item,
  locale,
  lot,
  messages,
  photos,
  photosUnavailable = false,
  reputation,
  username,
  watch,
}: {
  access?: ItemAccess;
  engagement?: MemberEngagementProps;
  item: PublicMemberItem;
  locale: Locale;
  lot: string;
  messages: Messages;
  photos: string[];
  photosUnavailable?: boolean;
  reputation?: Reputation | null;
  username: string;
  watch?: AuctionWatchState | null;
}) {
  const labels = messages.memberItem;
  const restricted = access === "public" ? null : access;
  return (
    <ShellLayout
      headerActions={
        <HeaderLink href={`/${locale}/${username}`} icon={Store}>
          @{username}
        </HeaderLink>
      }
      title={
        restricted
          ? labels[restricted === "private" ? "privateTitle" : "unavailableTitle"]
          : item.title
      }
    >
      {restricted ? (
        <RestrictedItem access={restricted} labels={labels} />
      ) : (
        <div
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]"
          data-slot="member-item"
        >
          <div className="grid min-w-0 gap-3">
            {photosUnavailable ? (
              <Banner live="assertive" role="alert" variant="destructive">
                {labels.photosUnavailable}
              </Banner>
            ) : null}
            <LotGallery labels={labels.gallery} photos={photos} title={item.title} />
          </div>
          <ItemSummary
            engagement={engagement}
            item={item}
            labels={labels}
            locale={locale}
            lot={lot}
            messages={messages}
            username={username}
            watch={watch}
          />
          {reputation ? (
            <div className="lg:col-span-2">
              <SellerReputation
                labels={messages.sellerReputation}
                locale={locale}
                reputation={reputation}
              />
            </div>
          ) : null}
        </div>
      )}
    </ShellLayout>
  );
}
