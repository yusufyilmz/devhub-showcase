import { notFound, redirect } from "next/navigation";

import { listAuctionSubmissions } from "@shared/mezatonline-lib/repositories/auctions";
import { listCatalogItems } from "@shared/mezatonline-lib/repositories/catalog-items";
import { canSubmitCatalogItem } from "@shared/mezatonline-lib/services/auction";
import { isCatalogItemId } from "@shared/mezatonline-lib/services/catalog-draft";
import { generateRandomUUID } from "@shared/utils/generate-random-uuid";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { AuctionSubmissionsPage } from "@/app/views/auction/auction-submissions-page";

import { saveSubmission } from "./actions";

export default async function AccountAuctionsRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ item?: string; notice?: string; submission?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in`);
  const search = await searchParams;
  const [submissions, items] = await Promise.all([
    listAuctionSubmissions(session.client),
    listCatalogItems(session.client, session.userId),
  ]);
  const selected =
    submissions.data.find(({ id }) => id === search.submission) ??
    submissions.data.find(
      ({ item_id, status }) => item_id === search.item && status !== "rejected",
    );
  const active = new Set(
    submissions.data.filter(({ status }) => status !== "rejected").map(({ item_id }) => item_id),
  );
  return (
    <AuctionSubmissionsPage
      error={Boolean(submissions.error || items.error)}
      itemId={isCatalogItemId(search.item) ? search.item : undefined}
      items={
        items.data?.filter(
          (item) =>
            canSubmitCatalogItem(item) && (item.id === selected?.item_id || !active.has(item.id)),
        ) ?? []
      }
      locale={locale}
      messages={getMessages(locale)}
      notice={search.notice}
      requestId={selected?.id ?? generateRandomUUID()}
      saveSubmission={saveSubmission}
      selected={selected}
      submissions={submissions.data}
    />
  );
}
