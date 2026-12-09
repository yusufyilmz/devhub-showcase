import { notFound, redirect } from "next/navigation";

import { hasPilotScope } from "@shared/mezatonline-lib/repositories/pilot-roles";
import { listPendingSellerApplications } from "@shared/mezatonline-lib/repositories/seller-applications";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { SellerReviewPage } from "@/app/views/admin/seller-review-page";

import { recordTrustDecision, reviewSeller } from "./actions";

export default async function SellerReviewRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ lot?: string; review?: string; trust?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const search = await searchParams;
  const lot = lotSlug(search.lot);
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in?lot=${lot}`);
  if (!(await hasPilotScope(session.client, "review_sellers"))) notFound();

  const [{ data, error }, canReviewCatalog, canManageTrust] = await Promise.all([
    listPendingSellerApplications(session.client, session.userId),
    hasPilotScope(session.client, "review_catalog"),
    hasPilotScope(session.client, "manage_roles"),
  ]);

  return (
    <SellerReviewPage
      applications={data}
      canReviewCatalog={canReviewCatalog}
      decisionFailed={search.review === "failed"}
      decisionSaved={search.review === "saved"}
      error={Boolean(error)}
      locale={locale}
      lot={lot}
      messages={getMessages(locale)}
      reviewSeller={reviewSeller}
      trust={canManageTrust ? { action: recordTrustDecision, notice: search.trust } : undefined}
    />
  );
}
