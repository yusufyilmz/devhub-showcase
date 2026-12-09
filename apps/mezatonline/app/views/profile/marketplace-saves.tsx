import Link from "next/link";

import type { MarketplaceSave } from "@shared/mezatonline-lib/repositories/marketplace-saves";

import type { Locale, Messages } from "@mezatonline/i18n";

import { Banner } from "../../components/banner";
import { Card, CardContent, CardHeader } from "../../components/card";
import {
  type MarketplaceSaveAction,
  MarketplaceSaveForm,
} from "../marketplace/marketplace-save-form";

export function MarketplaceSaves({
  action,
  entries,
  labels,
  locale,
  lot,
  saveFailed,
  watchlistFailed = false,
}: {
  action: MarketplaceSaveAction;
  entries: MarketplaceSave[] | null;
  labels: Messages["marketplaceSaves"];
  locale: Locale;
  lot: string;
  saveFailed: boolean;
  watchlistFailed?: boolean;
}) {
  return (
    <Card asChild className="max-w-3xl">
      <section aria-labelledby="marketplace-saves-title">
        <CardHeader className="px-4 sm:px-6">
          <h2 className="font-display text-2xl" id="marketplace-saves-title">
            {labels.title}
          </h2>
        </CardHeader>
        <CardContent className="grid gap-4 px-4 sm:px-6">
          {saveFailed && (
            <Banner role="alert" variant="destructive">
              {labels.saveFailed}
            </Banner>
          )}
          {watchlistFailed && (
            <Banner role="alert" variant="destructive">
              {labels.watch.loadFailed}
            </Banner>
          )}
          {!entries ? (
            <Banner role="alert" variant="destructive">
              {labels.loadFailed}
            </Banner>
          ) : (
            (["item", "auction", "watch", "seller"] as const).map((kind) => (
              <SaveList
                action={action}
                entries={entries}
                key={kind}
                kind={kind}
                labels={labels}
                locale={locale}
                lot={lot}
              />
            ))
          )}
        </CardContent>
      </section>
    </Card>
  );
}

function SaveList({
  action,
  entries,
  kind,
  labels,
  locale,
  lot,
}: {
  action: MarketplaceSaveAction;
  entries: MarketplaceSave[];
  kind: MarketplaceSave["kind"];
  labels: Messages["marketplaceSaves"];
  locale: Locale;
  lot: string;
}) {
  const visible = entries.filter((entry) => entry.kind === kind);
  const text = labels[kind];
  const sectionId = {
    auction: "saved-auctions",
    item: "liked-items",
    seller: "followed-members",
    watch: "watched-auctions",
  }[kind];
  return (
    <div className="grid scroll-mt-20 gap-2" id={sectionId}>
      <h3 className="font-semibold">{text.title}</h3>
      {visible.length ? (
        <ul className="divide-y">
          {visible.map((entry) => {
            const title = entry.title ?? text.unavailable;
            const href = savedEntryHref(locale, entry);
            return (
              <li
                className="flex flex-wrap items-center justify-between gap-2 py-2"
                key={entry.target}
              >
                {href ? (
                  <Link
                    className="rounded-sm text-primary underline underline-offset-4 wrap-anywhere"
                    href={href}
                  >
                    {title}
                  </Link>
                ) : (
                  <span className="wrap-anywhere">{title}</span>
                )}
                <MarketplaceSaveForm
                  action={action}
                  enabled={false}
                  fromProfile
                  kind={kind}
                  label={text.remove}
                  locale={locale}
                  lot={lot}
                  target={entry.target}
                />
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">{text.empty}</p>
      )}
    </div>
  );
}

function savedEntryHref(locale: Locale, entry: MarketplaceSave) {
  if (!entry.slug) return null;
  if (entry.kind === "auction" || entry.kind === "watch")
    return `/${locale}/auctions/${entry.slug}`;
  const storefront = `/${locale}/${entry.slug}`;
  return entry.kind === "item" ? `${storefront}/items/${entry.target}` : storefront;
}
