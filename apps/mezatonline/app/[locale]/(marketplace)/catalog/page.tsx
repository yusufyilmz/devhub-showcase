import { notFound, redirect } from "next/navigation";

import type { CatalogQuery } from "@shared/mezatonline-lib/services/catalog-discovery";

import { isLocale } from "@mezatonline/i18n";

import { querySuffix } from "../legacy-query";

export default async function CatalogRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<CatalogQuery>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  redirect(`/${locale}/auctions${querySuffix(await searchParams)}`);
}
