import Link from "next/link";
import type { ReactNode } from "react";

import type { CatalogItem } from "@shared/mezatonline-lib/repositories/catalog-items";
import { canSubmitCatalogItem } from "@shared/mezatonline-lib/services/auction";
import { getListingSubcategory } from "@shared/mezatonline-lib/services/listing-policy";
import { Input } from "@shared/ui/input";
import type { LucideIcon } from "lucide-react";
import { Ban, Check, Clock, Gavel, MessageSquareWarning, Pencil, Plus } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Badge } from "../../components/badge";
import { Banner } from "../../components/banner";
import { Button } from "../../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/card";
import { DecorativeIcon } from "../../components/decorative-icon";
import { ViewEmptyState } from "../../components/view-empty-state";
import { HeaderLink } from "../../layout/header/header-link";
import { ShellLayout } from "../../layout/page/shell-layout";
import { ListingReviewBadge } from "../marketplace/listing-review-badge";
import type { ItemSaveState } from "../types/form-actions";
import { ItemForm } from "./item-form";
import { ItemVisibility } from "./item-visibility";
import { ListingGallery, type ListingGalleryData } from "./listing-gallery";
import { SubmitReviewButton } from "./submit-review-button";

type CatalogDraft = Pick<
  CatalogItem,
  "description" | "id" | "inventory_visibility" | "status" | "subcategory" | "title"
>;
type CatalogListItem = Pick<CatalogItem, "id" | "status" | "subcategory" | "title">;
type CatalogReview = { id: number; note: string; status: CatalogItem["status"] };
type CatalogReviewHistory = { data?: CatalogReview[] | null; error?: unknown } | null;
type SaveItem = (state: ItemSaveState, formData: FormData) => Promise<ItemSaveState>;

function fill(template: string, params: Record<string, number | string>) {
  return Object.entries(params).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

const statusIcons: Record<CatalogItem["status"], LucideIcon> = {
  approved: Check,
  changes_requested: MessageSquareWarning,
  draft: Pencil,
  pending_review: Clock,
  rejected: Ban,
};

function ListingStatusBadge({
  messages,
  status,
}: {
  messages: Messages;
  status: CatalogItem["status"];
}) {
  return (
    <Badge className="whitespace-normal" variant="outline">
      <DecorativeIcon icon={statusIcons[status]} />
      {messages.itemReview.status[status]}
    </Badge>
  );
}

function WorkspaceSection({
  children,
  id,
  step,
  title,
}: {
  children: ReactNode;
  id: string;
  step: number;
  title: string;
}) {
  const headingId = `${id}-heading`;
  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-4 rounded-2xl border bg-card p-5"
      id={id}
    >
      <h3 className="flex items-center gap-3 font-display text-xl" id={headingId}>
        <span className="inline-flex size-8 items-center justify-center rounded-full border text-sm font-medium">
          {step}
        </span>
        {title}
      </h3>
      {children}
    </section>
  );
}

function SellerListings({
  itemId,
  items,
  itemsError,
  lot,
  messages,
  path,
}: {
  itemId: string | undefined;
  items: CatalogListItem[] | null;
  itemsError: boolean;
  lot: string;
  messages: Messages;
  path: string;
}) {
  const labels = messages.sellerItems;
  return (
    <Card>
      <CardHeader className="border-b border-border/80">
        <CardTitle>
          <h2 className="font-display text-2xl" id="seller-listings">
            {labels.drafts}
          </h2>
        </CardTitle>
        {items?.length ? (
          <p className="text-muted-foreground text-sm">
            {fill(labels.inventoryCount, { count: items.length })}
          </p>
        ) : null}
      </CardHeader>
      <CardContent>
        <nav
          aria-labelledby="seller-listings"
          className="grid gap-3 lg:max-h-[calc(100dvh-12rem)] lg:overflow-y-auto lg:pe-1"
          data-slot="inventory-list"
        >
          <Button asChild className="min-h-11" variant={itemId ? "outline" : "default"}>
            <Link
              aria-current={!itemId ? "page" : undefined}
              href={{ pathname: path, query: { lot } }}
            >
              <DecorativeIcon icon={Plus} />
              {labels.newDraft}
            </Link>
          </Button>
          {itemsError && (
            <Banner live="assertive" role="alert" variant="destructive">
              {labels.loadFailed}
            </Banner>
          )}
          {!itemsError && !items?.length && (
            <ViewEmptyState description={labels.emptyLead} title={labels.empty} />
          )}
          {items?.map((listing) => {
            const classification = getListingSubcategory(listing.subcategory);
            return (
              <Link
                aria-current={listing.id === itemId ? "page" : undefined}
                className="grid min-h-11 min-w-0 gap-1 rounded-xl border bg-background p-3 transition-[background-color,border-color,box-shadow] duration-theme ease-theme hover:border-primary/40 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none aria-[current=page]:border-primary/60 aria-[current=page]:bg-secondary"
                href={{ pathname: path, query: { item: listing.id, lot } }}
                key={listing.id}
              >
                <span className="font-medium wrap-anywhere">{listing.title}</span>
                <span className="text-muted-foreground text-sm wrap-anywhere">
                  {classification
                    ? messages.listingPolicy.subcategories[classification.id]
                    : listing.subcategory}
                </span>
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <ListingStatusBadge messages={messages} status={listing.status} />
                  <span className="text-sm">{labels.nextAction[listing.status]}</span>
                </span>
              </Link>
            );
          })}
        </nav>
      </CardContent>
    </Card>
  );
}

function ListingDetails({ item, messages }: { item: CatalogDraft; messages: Messages }) {
  const classification = getListingSubcategory(item.subcategory);
  const policy = messages.listingPolicy;
  const labels = messages.sellerItems;
  return (
    <div className="grid gap-4">
      <dl className="grid gap-3 rounded-lg border bg-muted/40 p-4 sm:grid-cols-3">
        {classification && (
          <div>
            <dt className="text-muted-foreground text-sm">{labels.category}</dt>
            <dd className="wrap-anywhere">{policy.categories[classification.category]}</dd>
          </div>
        )}
        <div>
          <dt className="text-muted-foreground text-sm">{labels.subcategory}</dt>
          <dd className="wrap-anywhere">
            {classification ? policy.subcategories[classification.id] : item.subcategory}
          </dd>
        </div>
        {classification && (
          <div>
            <dt className="mb-1 text-muted-foreground text-sm">{labels.reviewRequirements}</dt>
            <dd>
              <ListingReviewBadge labels={policy.review} review={classification.review} />
            </dd>
          </div>
        )}
      </dl>
      {item.description && (
        <p className="wrap-break-word whitespace-pre-wrap">{item.description}</p>
      )}
    </div>
  );
}

function ListingReviewHistory({
  messages,
  reviews,
}: {
  messages: Messages;
  reviews: CatalogReviewHistory;
}) {
  if (reviews?.error) {
    return (
      <Banner live="assertive" role="alert" variant="destructive">
        {messages.itemReview.loadFailed}
      </Banner>
    );
  }
  if (!reviews?.data?.length) return null;

  return (
    <div>
      <h4 className="font-medium">{messages.sellerItems.reviewHistory}</h4>
      <div className="mt-3">
        <ol className="divide-y">
          {reviews.data.map((review) => (
            <li className="grid gap-2 py-3 first:pt-0 last:pb-0" key={review.id}>
              <ListingStatusBadge messages={messages} status={review.status} />
              {review.note && <p className="wrap-break-word whitespace-pre-wrap">{review.note}</p>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function VisibilityFeedback({
  labels,
  notice,
}: {
  labels: Messages["inventory"];
  notice?: string;
}) {
  if (notice === "saved") return <Banner variant="success">{labels.updated}</Banner>;
  if (notice !== "failed") return null;
  return (
    <Banner live="assertive" role="alert" variant="destructive">
      {labels.unavailable}
    </Banner>
  );
}

function AuctionSubmissionLink({
  item,
  locale,
  label,
}: {
  item: CatalogDraft | null;
  locale: Locale;
  label: string;
}) {
  if (!item || !canSubmitCatalogItem(item)) return null;
  return (
    <HeaderLink
      className="justify-self-start"
      href={`/${locale}/account/auctions?item=${item.id}`}
      icon={Gavel}
    >
      {label}
    </HeaderLink>
  );
}

function ItemEditor({
  editable,
  formItemId,
  item,
  labels,
  locale,
  lot,
  messages,
  reviewFailed,
  reviewSubmitted,
  saved,
  saveItem,
  selectedError,
  visibilityNotice,
}: {
  editable: boolean;
  formItemId: string;
  item: CatalogDraft | null;
  labels: Messages["sellerItems"];
  locale: Locale;
  lot: string;
  messages: Messages;
  reviewFailed: boolean;
  reviewSubmitted: boolean;
  saved: boolean;
  saveItem: SaveItem;
  selectedError: boolean;
  visibilityNotice?: string;
}) {
  return (
    <section aria-labelledby="seller-item-heading" className="min-w-0">
      <Card>
        <CardHeader className="border-b border-border/80">
          <CardTitle>
            <h2 className="font-display text-2xl wrap-anywhere" id="seller-item-heading">
              {item?.title ?? labels.editorTitle}
            </h2>
          </CardTitle>
          {item && (
            <div className="grid gap-2">
              <div className="flex flex-wrap items-center gap-2 text-muted-foreground text-sm">
                <span>{labels.reviewStatus}</span>
                <ListingStatusBadge messages={messages} status={item.status} />
              </div>
              <p className="text-sm wrap-break-word">{labels.statusNote[item.status]}</p>
            </div>
          )}
        </CardHeader>
        <CardContent>
          {saved ? <Banner variant="success">{labels.saved}</Banner> : null}
          <VisibilityFeedback labels={messages.inventory} notice={visibilityNotice} />
          {reviewSubmitted && item?.status === "pending_review" ? (
            <Banner variant="success">{labels.submitted}</Banner>
          ) : null}
          {reviewFailed ? (
            <Banner live="assertive" role="alert" variant="destructive">
              {labels.submitFailed}
            </Banner>
          ) : null}
          {selectedError ? (
            <Banner live="assertive" role="alert" variant="destructive">
              {labels.loadFailed}
            </Banner>
          ) : editable ? (
            <ItemForm
              item={item}
              itemId={formItemId}
              key={item?.id ?? "new"}
              locale={locale}
              lot={lot}
              messages={messages}
              saveItem={saveItem}
            />
          ) : item ? (
            <section aria-labelledby="item-readonly-heading" className="grid gap-3">
              <h3
                className="flex items-center gap-3 font-display text-xl"
                id="item-readonly-heading"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-full border text-sm font-medium">
                  1
                </span>
                {labels.sections.details}
              </h3>
              <ListingDetails item={item} messages={messages} />
            </section>
          ) : null}
        </CardContent>
      </Card>
    </section>
  );
}

function ItemReviewSection({
  editable,
  item,
  labels,
  locale,
  lot,
  messages,
  reviews,
  submitItemForReview,
}: {
  editable: boolean;
  item: CatalogDraft;
  labels: Messages["sellerItems"];
  locale: Locale;
  lot: string;
  messages: Messages;
  reviews: CatalogReviewHistory;
  submitItemForReview: (formData: FormData) => Promise<void>;
}) {
  if (!editable && !reviews?.error && !reviews?.data?.length) return null;
  return (
    <WorkspaceSection id="item-review" step={5} title={labels.sections.review}>
      {editable ? (
        <form
          action={submitItemForReview}
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-secondary/35 p-4"
        >
          <Input name="locale" type="hidden" unstyled value={locale} />
          <Input name="lot" type="hidden" unstyled value={lot} />
          <Input name="itemId" type="hidden" unstyled value={item.id} />
          <p className="text-muted-foreground text-sm">{labels.submitHint}</p>
          <SubmitReviewButton labels={labels} />
        </form>
      ) : null}
      <ListingReviewHistory messages={messages} reviews={reviews} />
    </WorkspaceSection>
  );
}

export function SellerItemsPage({
  changeItemVisibility,
  editable,
  formItemId,
  gallery,
  imageError,
  item,
  itemId,
  items,
  itemsError,
  locale,
  lot,
  messages,
  moveItemImage,
  removeItemImage,
  reviewFailed,
  reviews,
  reviewSubmitted,
  saveItem,
  saved,
  selectedError,
  submitItemForReview,
  visibilityNotice,
}: {
  changeItemVisibility?: (formData: FormData) => Promise<void>;
  editable: boolean;
  formItemId: string;
  gallery: ListingGalleryData;
  imageError: boolean;
  item: CatalogDraft | null;
  itemId: string | undefined;
  items: CatalogListItem[] | null;
  itemsError: boolean;
  locale: Locale;
  lot: string;
  messages: Messages;
  moveItemImage?: (direction: "cover" | "earlier" | "later", formData: FormData) => Promise<void>;
  removeItemImage: (formData: FormData) => Promise<void>;
  reviewFailed: boolean;
  reviews: CatalogReviewHistory;
  reviewSubmitted: boolean;
  saveItem: SaveItem;
  saved: boolean;
  selectedError: boolean;
  submitItemForReview: (formData: FormData) => Promise<void>;
  visibilityNotice?: string;
}) {
  const labels = messages.sellerItems;
  const path = `/${locale}/account/items`;

  return (
    <ShellLayout
      description={labels.lead}
      headerActions={
        <>
          <HeaderLink href={{ pathname: `/${locale}/listing-policy`, query: { lot } }}>
            {messages.listingPolicy.title}
          </HeaderLink>
          <HeaderLink href={`/${locale}/account/auctions`} icon={Gavel}>
            {messages.auctionSubmissions.title}
          </HeaderLink>
        </>
      }
      title={labels.title}
    >
      <div
        className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)]"
        data-slot="inventory-workspace"
      >
        <SellerListings
          itemId={itemId}
          items={items}
          itemsError={itemsError}
          lot={lot}
          messages={messages}
          path={path}
        />
        <div className="grid min-w-0 gap-4">
          <ItemEditor
            editable={editable}
            formItemId={formItemId}
            item={item}
            labels={labels}
            locale={locale}
            lot={lot}
            messages={messages}
            reviewFailed={reviewFailed}
            reviewSubmitted={reviewSubmitted}
            saved={saved}
            saveItem={saveItem}
            selectedError={selectedError}
            visibilityNotice={visibilityNotice}
          />
          <WorkspaceSection id="item-photo-section" step={3} title={labels.sections.photos}>
            {item ? (
              <ListingGallery
                editable={editable}
                gallery={gallery}
                imageError={imageError}
                item={item}
                labels={labels}
                locale={locale}
                lot={lot}
                moveItemImage={moveItemImage}
                removeItemImage={removeItemImage}
              />
            ) : (
              <p className="text-muted-foreground text-sm">{labels.photosAfterSave}</p>
            )}
          </WorkspaceSection>
          <ItemVisibility
            action={changeItemVisibility}
            item={item}
            labels={messages.inventory}
            legend={labels.sections.visibility}
            locale={locale}
            lot={lot}
            step={4}
          />
          {item ? (
            <ItemReviewSection
              editable={editable}
              item={item}
              labels={labels}
              locale={locale}
              lot={lot}
              messages={messages}
              reviews={reviews}
              submitItemForReview={submitItemForReview}
            />
          ) : null}
          <AuctionSubmissionLink
            item={item}
            label={messages.auctionSubmissions.sendToAuction}
            locale={locale}
          />
        </div>
      </div>
    </ShellLayout>
  );
}
