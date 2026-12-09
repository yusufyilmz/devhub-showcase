import { notFound, redirect } from "next/navigation";

import {
  type AuctionInvestigation,
  readAuctionInvestigation,
} from "@shared/mezatonline-lib/repositories/auction-investigation";
import { hasPilotScope } from "@shared/mezatonline-lib/repositories/pilot-roles";
import { lotSlugRegex } from "@shared/mezatonline-lib/services/auction";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { InvestigationPage } from "@/app/views/admin/investigation-page";

import { recordInvestigation } from "./actions";

export default async function InvestigationRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ saved?: string; slug?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in`);
  if (!(await hasPilotScope(session.client, "review_catalog"))) notFound();
  const search = await searchParams;
  const slug = search.slug && lotSlugRegex.test(search.slug) ? search.slug : "";
  const loaded = slug ? await readAuctionInvestigation(session.client, slug) : null;
  return (
    <InvestigationPage
      action={recordInvestigation.bind(null, locale)}
      locale={locale}
      messages={getMessages(locale)}
      report={(loaded?.data as AuctionInvestigation | null) ?? null}
      saved={search.saved === "1"}
      slug={slug}
    />
  );
}
