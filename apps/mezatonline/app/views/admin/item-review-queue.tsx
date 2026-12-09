"use client";

import Image from "next/image";
import { useState } from "react";

import type { QueuedItem } from "@shared/mezatonline-lib/repositories/catalog-items";
import { getListingSubcategory } from "@shared/mezatonline-lib/services/listing-policy";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { formatTime } from "@shared/utils/format";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Badge } from "../../components/badge";
import { Banner } from "../../components/banner";
import { Label } from "../../components/label";
import { Textarea } from "../../components/textarea";
import { ListingReviewBadge } from "../marketplace/listing-review-badge";
import { type ModerationDecision, ModerationDecisionForm } from "./moderation-decision-form";
import { QueueChoice, QueueFilter } from "./queue-controls";

export type ItemReviewEntry = Pick<
  QueuedItem,
  | "description"
  | "id"
  | "review_history"
  | "review_revision"
  | "seller_id"
  | "status"
  | "subcategory"
  | "title"
> & {
  photoLoadFailed: boolean;
  photos: { path: string; url: string }[];
};

type ReviewFilter = "all" | "documentation" | "excluded" | "standard";

export function ItemReviewQueue({
  decideItem,
  items,
  locale,
  lot,
  messages,
}: {
  decideItem: (formData: FormData) => Promise<void>;
  items: ItemReviewEntry[];
  locale: Locale;
  lot: string;
  messages: Messages;
}) {
  const labels = messages.itemReview;
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const visible = items.filter((item) => {
    const review = getListingSubcategory(item.subcategory)?.review ?? "standard";
    return filter === "all" || review === filter;
  });
  const selected = visible.find((item) => item.id === selectedId) ?? visible[0];

  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)]">
      <div className="grid min-w-0 gap-3">
        <QueueFilter
          legend={labels.filters}
          name="item-queue-filter"
          onChange={(value) => setFilter(value as ReviewFilter)}
          options={[
            { label: labels.filterAll, value: "all" },
            { label: labels.filterStandard, value: "standard" },
            { label: labels.filterDocumentation, value: "documentation" },
            { label: labels.filterExcluded, value: "excluded" },
          ]}
          value={filter}
        />
        <p className="text-sm text-muted-foreground">
          {labels.queueCount.replace("{count}", String(visible.length))}
        </p>
        {visible.length === 0 ? (
          <p className="text-sm text-muted-foreground">{labels.noFilterMatch}</p>
        ) : (
          <section
            aria-label={labels.selectItem}
            className="grid max-h-80 gap-2 overflow-y-auto lg:max-h-[40rem]"
          >
            {visible.map((item) => (
              <QueueChoice
                current={item.id === selected?.id}
                key={item.id}
                meta={labels.status[item.status]}
                onSelect={() => setSelectedId(item.id)}
                title={item.title}
              />
            ))}
          </section>
        )}
      </div>
      {selected && (
        <ItemReviewDetail
          decideItem={decideItem}
          item={selected}
          key={selected.id}
          locale={locale}
          lot={lot}
          messages={messages}
        />
      )}
    </div>
  );
}

function ItemReviewDetail({
  decideItem,
  item,
  locale,
  lot,
  messages,
}: {
  decideItem: (formData: FormData) => Promise<void>;
  item: ItemReviewEntry;
  locale: Locale;
  lot: string;
  messages: Messages;
}) {
  const labels = messages.itemReview;
  const [photoIndex, setPhotoIndex] = useState(0);
  const subcategory = getListingSubcategory(item.subcategory);
  const photo = item.photos[photoIndex] ?? item.photos[0];
  const decisions: ModerationDecision[] = [
    { confirm: false, label: labels.approve, value: "approved" },
    {
      confirm: false,
      label: labels.requestChanges,
      value: "changes_requested",
      variant: "outline",
    },
    {
      confirm: true,
      confirmLabel: labels.confirmDecision,
      label: labels.reject,
      value: "rejected",
      variant: "destructive",
    },
  ];

  return (
    <section aria-labelledby={`review-${item.id}`} className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="font-display text-2xl leading-tight wrap-anywhere" id={`review-${item.id}`}>
          {item.title}
        </h2>
        <Badge variant="secondary">{labels.status[item.status]}</Badge>
      </div>
      {subcategory && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-secondary/45 px-3 py-2">
          <p className="text-sm wrap-anywhere text-muted-foreground">
            {messages.listingPolicy.categories[subcategory.category]} ·{" "}
            {messages.listingPolicy.subcategories[subcategory.id]}
          </p>
          <ListingReviewBadge labels={messages.listingPolicy.review} review={subcategory.review} />
        </div>
      )}
      {subcategory?.review === "documentation" && (
        <Banner variant="warning">{labels.policyFlag.documentation}</Banner>
      )}
      {subcategory?.review === "excluded" && (
        <Banner variant="destructive">{labels.policyFlag.excluded}</Banner>
      )}
      <p className="text-sm text-muted-foreground">{labels.ownerReferenceLead}</p>
      {item.description && (
        <p className="text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap">
          {item.description}
        </p>
      )}
      <div className="grid min-w-0 gap-3">
        <h3 className="text-sm font-medium">{labels.evidence}</h3>
        {item.photoLoadFailed && (
          <Banner live="assertive" role="alert" variant="destructive">
            {messages.sellerItems.photoLoadFailed}
          </Banner>
        )}
        {photo ? (
          <div className="grid min-w-0 gap-2">
            <Image
              alt={`${item.title} (${item.photos.indexOf(photo) + 1})`}
              className="aspect-video w-full rounded-xl border object-cover"
              height={360}
              src={photo.url}
              unoptimized
              width={640}
            />
            {item.photos.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {item.photos.map((image, index) => (
                  <Button
                    aria-label={`${messages.home.gallery.showImage} ${index + 1}`}
                    className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    key={image.path}
                    onClick={() => setPhotoIndex(index)}
                    type="button"
                    unstyled
                  >
                    <Image
                      alt=""
                      className="size-16 rounded-md object-cover"
                      height={64}
                      src={image.url}
                      unoptimized
                      width={64}
                    />
                  </Button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{labels.noPhotos}</p>
        )}
      </div>
      {item.review_history.length > 0 && (
        <div className="grid gap-2 rounded-xl border px-4 py-3">
          <h3 className="font-medium">{messages.sellerItems.reviewHistory}</h3>
          <ol className="divide-y">
            {item.review_history.map((review) => (
              <li className="grid gap-1.5 py-2 last:pb-0" key={review.id}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Badge variant="outline">{labels.status[review.status]}</Badge>
                  <time className="text-xs text-muted-foreground" dateTime={review.created_at}>
                    {formatTime(review.created_at, locale)}
                  </time>
                </div>
                {review.note && (
                  <p className="text-sm wrap-anywhere whitespace-pre-wrap">{review.note}</p>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}
      <ModerationDecisionForm
        action={decideItem}
        ariaLabel={item.title}
        cancelLabel={messages.common.cancel}
        confirmBody={labels.confirmBody}
        decisions={decisions}
        fieldName="decision"
        pendingLabel={messages.common.processing}
      >
        <Input name="locale" type="hidden" unstyled value={locale} />
        <Input name="lot" type="hidden" unstyled value={lot} />
        <Input name="itemId" type="hidden" unstyled value={item.id} />
        <Input name="revision" type="hidden" unstyled value={item.review_revision} />
        <Label htmlFor={`note-${item.id}`}>{labels.note}</Label>
        <Textarea className="min-h-24" id={`note-${item.id}`} maxLength={1000} name="note" />
      </ModerationDecisionForm>
    </section>
  );
}
