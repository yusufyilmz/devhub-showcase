import { notFound, redirect } from "next/navigation";

import { supabaseServer } from "@shared/mezatonline-lib/db/server";
import { resolveMemberStoreAlias } from "@shared/mezatonline-lib/repositories/profiles";
import { isMemberUsername } from "@shared/mezatonline-lib/services/marketplace";

import { isLocale } from "@mezatonline/i18n";

import { querySuffix } from "../../legacy-query";

export default async function LegacyStoreRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !/^[a-z0-9-]{3,60}$/.test(slug)) notFound();
  const client = await supabaseServer();
  const result = client && (await resolveMemberStoreAlias(client, slug));
  if (result?.error) throw new Error("Could not resolve storefront link");
  if (!result?.data || !isMemberUsername(result.data)) notFound();
  redirect(`/${locale}/${result.data}${querySuffix(await searchParams)}`);
}
