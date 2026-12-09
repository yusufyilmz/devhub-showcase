import { notFound, redirect } from "next/navigation";

import { readSellerApplication } from "@shared/mezatonline-lib/repositories/seller-applications";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { SellerApplicationPage } from "@/app/views/seller-application/seller-application-page";

import { applyToSell } from "../../seller-application/actions";

export default async function BusinessVerificationRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ lot?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const lot = lotSlug((await searchParams).lot);
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in?lot=${lot}`);

  const { data, error } = await readSellerApplication(session.client, session.userId);

  return (
    <SellerApplicationPage
      application={data}
      applyToSell={applyToSell}
      error={error?.message ?? null}
      locale={locale}
      lot={lot}
      messages={getMessages(locale)}
    />
  );
}
