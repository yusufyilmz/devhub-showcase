import Link from "next/link";

import type { CatalogListing } from "@shared/mezatonline-lib/repositories/auctions";
import { maxPage, pageSize, statuses } from "@shared/mezatonline-lib/services/catalog-discovery";
import { listingCategories } from "@shared/mezatonline-lib/services/listing-policy";
import { Input as SharedInput } from "@shared/ui/input";
import { Label as SharedLabel } from "@shared/ui/label";
import { ChevronLeft, ChevronRight, CircleAlert, Search, SlidersHorizontal } from "lucide-react";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Alert, AlertTitle } from "../../components/alert";
import { Button } from "../../components/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/card";
import { DecorativeIcon } from "../../components/decorative-icon";
import { Input } from "../../components/input";
import { Label } from "../../components/label";
import { NativeSelect, NativeSelectOption } from "../../components/native-select";
import { Pagination, PaginationContent, PaginationItem } from "../../components/pagination";
import { ViewEmptyState } from "../../components/view-empty-state";
import { ShellLayout } from "../../layout/page/shell-layout";
import { FeaturedAuctionsBento } from "../auctions/bento";
import { ListingCategoryFields } from "../marketplace/listing-category-fields";
import { CatalogFilterSheet } from "./catalog-filter-sheet";
import { CatalogSort } from "./catalog-sort";

type CatalogPageProps = {
  approvedFeed?: boolean;
  invalidPrice: boolean;
  listings: CatalogListing[];
  loadFailed: boolean;
  locale: Locale;
  lot: string;
  messages: Messages;
  page: number;
  query: {
    category: string;
    ending?: string;
    lot: string;
    price: string;
    q: string;
    seller: string;
    sort: string;
    status: string;
    subcategory: string;
  };
};

function CatalogFilters({
  approvedFeed,
  invalidPrice,
  lot,
  messages,
  path,
  query,
}: Pick<CatalogPageProps, "approvedFeed" | "invalidPrice" | "lot" | "messages" | "query"> & {
  path: string;
}) {
  const labels = messages.catalog;
  const statusLabels = { ...messages.auction, open: messages.auction.openForBids };
  const availableStatuses = approvedFeed ? (["scheduled", "open"] as const) : statuses;

  return (
    <search aria-labelledby="catalog-filters" className="min-w-0">
      <Card>
        <CardHeader className="hidden border-b border-border/80 lg:grid">
          <CardTitle>
            <h2 className="flex items-center gap-2" id="catalog-filters">
              <DecorativeIcon className="text-brand-accent" icon={SlidersHorizontal} />
              {labels.filters}
            </h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            action={path}
            className="grid gap-4 [&_[data-slot=native-select-wrapper]]:w-full"
            id="catalog-filter-form"
            method="get"
          >
            <SharedInput name="lot" type="hidden" unstyled value={lot} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <ListingCategoryFields
                category={query.category}
                key={`${query.category}/${query.subcategory}`}
                messages={messages}
                subcategory={query.subcategory}
              />
              <div className="grid gap-2">
                <Label htmlFor="catalog-q">{labels.q}</Label>
                <div className="relative">
                  <DecorativeIcon
                    className="absolute inset-s-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    icon={Search}
                  />
                  <Input
                    className="ps-9"
                    defaultValue={query.q}
                    id="catalog-q"
                    maxLength={120}
                    name="q"
                    type="search"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="catalog-seller">{labels.seller}</Label>
                <Input
                  defaultValue={query.seller}
                  id="catalog-seller"
                  maxLength={120}
                  name="seller"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="catalog-price">{labels.price}</Label>
                <Input
                  aria-describedby={invalidPrice ? "catalog-feedback" : undefined}
                  aria-invalid={invalidPrice}
                  defaultValue={query.price}
                  id="catalog-price"
                  inputMode="decimal"
                  maxLength={120}
                  name="price"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="catalog-status">{labels.status}</Label>
                <NativeSelect defaultValue={query.status} id="catalog-status" name="status">
                  <NativeSelectOption value="">{labels.allStatuses}</NativeSelectOption>
                  {availableStatuses.map((status) => (
                    <NativeSelectOption key={status} value={status}>
                      {statusLabels[status]}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </div>
            </div>
            {approvedFeed && (
              <SharedLabel
                className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium"
                unstyled
              >
                <SharedInput
                  className="size-4 accent-primary"
                  defaultChecked={query.ending === "1"}
                  name="ending"
                  type="checkbox"
                  unstyled
                  value="1"
                />
                {messages.approvedAuctions.endingSoon}
              </SharedLabel>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <Button type="submit">{labels.apply}</Button>
              <Button asChild variant="outline">
                <a href={`${path}?${new URLSearchParams({ lot })}`}>{labels.clear}</a>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </search>
  );
}

function filterHref(
  path: string,
  query: CatalogPageProps["query"],
  omit: keyof CatalogPageProps["query"],
) {
  const params = new URLSearchParams();
  params.set("lot", query.lot);
  const values: [keyof CatalogPageProps["query"], string | undefined][] = [
    ["category", query.category],
    ["subcategory", omit === "category" ? "" : query.subcategory],
    ["q", query.q],
    ["seller", query.seller],
    ["price", query.price],
    ["status", query.status],
    ["sort", query.sort],
    ["ending", query.ending],
  ];
  for (const [key, value] of values) {
    if (key === omit || !value) continue;
    params.set(key, value);
  }
  return `${path}?${params.toString()}`;
}

function FilterChips({
  labels,
  messages,
  path,
  query,
}: {
  labels: Messages["catalog"];
  messages: Messages;
  path: string;
  query: CatalogPageProps["query"];
}) {
  const chips = [
    query.q ? { href: filterHref(path, query, "q"), label: `${labels.q}: ${query.q}` } : null,
    query.seller
      ? { href: filterHref(path, query, "seller"), label: `${labels.seller}: ${query.seller}` }
      : null,
    query.price
      ? { href: filterHref(path, query, "price"), label: `${labels.price}: ${query.price}` }
      : null,
    query.status
      ? { href: filterHref(path, query, "status"), label: `${labels.status}: ${query.status}` }
      : null,
    query.ending === "1"
      ? {
          href: filterHref(path, query, "ending"),
          label: messages.approvedAuctions.endingSoon,
        }
      : null,
    query.subcategory
      ? {
          href: filterHref(path, query, "subcategory"),
          label:
            messages.listingPolicy.subcategories[
              query.subcategory as keyof Messages["listingPolicy"]["subcategories"]
            ],
        }
      : null,
  ].filter((chip): chip is { href: string; label: string } => Boolean(chip?.label));
  if (!chips.length) return null;
  return (
    <ul aria-label={labels.filters} className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <li key={chip.href}>
          <Button asChild className="min-h-11 rounded-full" variant="outline">
            <Link href={chip.href}>{chip.label}</Link>
          </Button>
        </li>
      ))}
    </ul>
  );
}

function CatalogResults({
  approvedFeed,
  invalidPrice,
  listings,
  loadFailed,
  locale,
  messages,
  page,
  path,
  query,
}: Omit<CatalogPageProps, "lot"> & { path: string }) {
  const labels = messages.catalog;
  const feedback = invalidPrice ? labels.invalidPrice : loadFailed ? labels.loadFailed : null;
  const hasNextPage = page < maxPage && listings.length > pageSize;
  return (
    <section aria-labelledby="catalog-results" className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3">
        <h2 className="font-display text-2xl" id="catalog-results">
          {labels.results}
        </h2>
        <CatalogSort key={query.sort} labels={labels} selected={query.sort} />
      </div>
      <FilterChips labels={labels} messages={messages} path={path} query={query} />
      {feedback ? (
        <Alert id="catalog-feedback" variant="destructive">
          <DecorativeIcon icon={CircleAlert} />
          <AlertTitle className="line-clamp-none">{feedback}</AlertTitle>
        </Alert>
      ) : listings.length > 0 ? (
        <FeaturedAuctionsBento
          canonical={approvedFeed}
          cardIdPrefix="catalog-lot"
          layout="grid"
          listings={listings.slice(0, pageSize)}
          locale={locale}
          messages={messages}
          prominentFirst={false}
        />
      ) : (
        <ViewEmptyState title={labels.empty} />
      )}
      {!feedback && (page > 0 || hasNextPage) && (
        <Pagination aria-label={labels.pages}>
          <PaginationContent className="flex-wrap gap-2">
            {page > 0 && (
              <PaginationItem>
                <Button asChild variant="outline">
                  <Link href={{ pathname: path, query: { ...query, page: page - 1 } }}>
                    <DecorativeIcon className="rtl:-scale-x-100" icon={ChevronLeft} />
                    {labels.previous}
                  </Link>
                </Button>
              </PaginationItem>
            )}
            <PaginationItem>
              <span aria-current="page" className="px-2 text-sm text-muted-foreground">
                {labels.pageNumber.replace("{page}", String(page + 1))}
              </span>
            </PaginationItem>
            {hasNextPage && (
              <PaginationItem>
                <Button asChild variant="outline">
                  <Link href={{ pathname: path, query: { ...query, page: page + 1 } }}>
                    {labels.next}
                    <DecorativeIcon className="rtl:-scale-x-100" icon={ChevronRight} />
                  </Link>
                </Button>
              </PaginationItem>
            )}
          </PaginationContent>
        </Pagination>
      )}
    </section>
  );
}

export function CatalogPage(props: CatalogPageProps) {
  const { approvedFeed, invalidPrice, locale, lot, messages, query } = props;
  const section = approvedFeed ? "auctions" : "catalog";
  const path = `/${locale}/${section}`;

  return (
    <ShellLayout
      description={
        approvedFeed ? messages.approvedAuctions.description : messages.catalog.description
      }
      innerClassName="grid min-w-0 gap-5"
      title={approvedFeed ? messages.approvedAuctions.title : messages.catalog.title}
    >
      <nav
        aria-label={messages.marketplaceHome.categories}
        className="rounded-2xl border bg-card/65 p-3 sm:p-4"
      >
        <ul className="flex flex-wrap gap-2">
          {(["", ...listingCategories] as const).map((category) => (
            <li key={category}>
              <Button
                asChild
                className="min-h-11 rounded-full"
                variant={category === query.category ? "default" : "outline"}
              >
                <Link
                  aria-current={category === query.category ? "page" : undefined}
                  href={{ pathname: path, query: { ...query, category, subcategory: "" } }}
                >
                  {category
                    ? messages.listingPolicy.categories[category]
                    : messages.catalog.allCategories}
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="grid items-start gap-5 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-6">
        <CatalogFilterSheet closeLabel={messages.common.close} openLabel={messages.catalog.filters}>
          <CatalogFilters
            approvedFeed={approvedFeed}
            invalidPrice={invalidPrice}
            key={JSON.stringify(query)}
            lot={lot}
            messages={messages}
            path={path}
            query={query}
          />
        </CatalogFilterSheet>
        <CatalogResults {...props} path={path} />
      </div>
    </ShellLayout>
  );
}
