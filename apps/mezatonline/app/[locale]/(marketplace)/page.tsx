import { notFound, redirect } from "next/navigation";

import { supabaseServer } from "@shared/mezatonline-lib/db/server";
import { discoverApprovedAuctions } from "@shared/mezatonline-lib/repositories/auctions";
import { lotSlugRegex } from "@shared/mezatonline-lib/services/auction";
import { readCatalogQuery } from "@shared/mezatonline-lib/services/catalog-discovery";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { MarketplaceHomePage } from "@/app/views/home/marketplace-home-page";

import { querySuffix } from "./legacy-query";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const input = await searchParams;
  const lot = input.lot;
  if (typeof lot === "string") {
    if (!lotSlugRegex.test(lot)) notFound();
    redirect(`/${locale}/auctions/${lot}${querySuffix(input, ["lot"])}`);
  }
  const supabase = await supabaseServer();
  const filters = readCatalogQuery({ status: "open" });
  const result = supabase && (await discoverApprovedAuctions(supabase, filters.values));
  return (
    <MarketplaceHomePage
      listings={result?.data?.slice(0, 9) ?? []}
      loadFailed={!supabase || Boolean(result?.error)}
      locale={locale}
      messages={getMessages(locale)}
    />
  );
}
