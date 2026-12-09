import { notFound, redirect } from "next/navigation";

import {
  listCatalogImages,
  listCatalogReviewQueue,
} from "@shared/mezatonline-lib/repositories/catalog-items";
import { hasPilotScope } from "@shared/mezatonline-lib/repositories/pilot-roles";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { ItemReviewPage } from "@/app/views/admin/item-review-page";

import { decideItem } from "./actions";

export default async function ItemReviewRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ lot?: string; review?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const search = await searchParams;
  const lot = lotSlug(search.lot);
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in?lot=${lot}`);
  if (!(await hasPilotScope(session.client, "review_catalog"))) notFound();

  const [{ data, error }, canReviewBusiness] = await Promise.all([
    listCatalogReviewQueue(session.client, session.userId),
    hasPilotScope(session.client, "review_sellers"),
  ]);
  const items = await Promise.all(
    (data ?? []).map(async (item) => {
      const gallery = await listCatalogImages(session.client, `${item.seller_id}/${item.id}`);
      return {
        ...item,
        photoLoadFailed: Boolean(gallery.error),
        photos:
          gallery.data?.flatMap((image) =>
            image.signedUrl && image.path ? [{ path: image.path, url: image.signedUrl }] : [],
          ) ?? [],
      };
    }),
  );

  return (
    <ItemReviewPage
      canReviewBusiness={canReviewBusiness}
      decideItem={decideItem}
      decisionFailed={search.review === "failed"}
      decisionSaved={search.review === "saved"}
      error={Boolean(error)}
      items={error ? null : items}
      locale={locale}
      lot={lot}
      messages={getMessages(locale)}
    />
  );
}
