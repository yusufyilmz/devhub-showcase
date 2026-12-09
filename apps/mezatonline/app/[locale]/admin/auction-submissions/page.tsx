import { notFound } from "next/navigation";

import {
  listAuctionSubmissions,
  readAuctionItemHolds,
} from "@shared/mezatonline-lib/repositories/auctions";
import { listCatalogImages } from "@shared/mezatonline-lib/repositories/catalog-items";
import { hasPilotScope } from "@shared/mezatonline-lib/repositories/pilot-roles";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { AuctionSubmissionReviewPage } from "@/app/views/admin/auction-submission-review-page";

import { moderateAuction } from "./actions";

export default async function AuctionSubmissionReviewRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const session = await readVerifiedSession();
  if (!session || !(await hasPilotScope(session.client, "review_catalog"))) notFound();
  const [{ data, error }, holds, canReviewBusiness, canClearHold] = await Promise.all([
    listAuctionSubmissions(session.client, true),
    readAuctionItemHolds(session.client),
    hasPilotScope(session.client, "review_sellers"),
    hasPilotScope(session.client, "manage_roles"),
  ]);
  const submissions = await Promise.all(
    data.map(async (submission) => {
      const images = await listCatalogImages(
        session.client,
        submission.photo_folder,
        submission.image_order,
      );
      return {
        ...submission,
        holdReason: holds.byItem.get(submission.item_id),
        photoLoadFailed: Boolean(images.error),
        photos: images.data?.flatMap(({ signedUrl }) => (signedUrl ? [signedUrl] : [])) ?? [],
      };
    }),
  );
  const { notice } = await searchParams;
  return (
    <AuctionSubmissionReviewPage
      action={moderateAuction}
      canClearHold={canClearHold}
      canReviewBusiness={canReviewBusiness}
      error={Boolean(error || holds.error)}
      locale={locale}
      lot={lotSlug(undefined)}
      messages={getMessages(locale)}
      notice={notice}
      submissions={holds.error ? [] : submissions}
    />
  );
}
