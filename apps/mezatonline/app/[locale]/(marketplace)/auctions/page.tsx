import { notFound } from "next/navigation";

import { supabaseServer } from "@shared/mezatonline-lib/db/server";
import { discoverApprovedAuctions } from "@shared/mezatonline-lib/repositories/auctions";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";
import {
  type CatalogQuery,
  readCatalogQuery,
} from "@shared/mezatonline-lib/services/catalog-discovery";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { CatalogPage } from "@/app/views/catalog/catalog-page";

export default async function ApprovedAuctionsRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<CatalogQuery>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const input = await searchParams;
  const filters = readCatalogQuery(input);
  const lot = lotSlug(input.lot);
  const ending = input.ending === "1" ? "1" : "";
  const status =
    filters.query.status === "open" || filters.query.status === "scheduled"
      ? filters.query.status
      : "";
  const client = filters.invalidPrice ? null : await supabaseServer();
  const result =
    client &&
    (await discoverApprovedAuctions(client, {
      ...filters.values,
      auction_filter: status,
      ending_only: ending === "1",
    }));

  return (
    <CatalogPage
      approvedFeed
      invalidPrice={filters.invalidPrice}
      listings={result?.data ?? []}
      loadFailed={!filters.invalidPrice && (!client || Boolean(result?.error))}
      locale={locale}
      lot={lot}
      messages={getMessages(locale)}
      page={filters.values.page_index}
      query={{ ...filters.query, ending, lot, status }}
    />
  );
}
