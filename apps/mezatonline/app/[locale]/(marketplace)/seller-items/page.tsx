import { notFound, redirect } from "next/navigation";

import { isLocale } from "@mezatonline/i18n";

import { querySuffix } from "../legacy-query";

export default async function LegacySellerItemsRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  redirect(`/${locale}/account/items${querySuffix(await searchParams)}`);
}
