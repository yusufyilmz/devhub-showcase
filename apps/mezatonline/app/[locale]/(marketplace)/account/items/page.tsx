import { notFound, redirect } from "next/navigation";

import { listAuctionSubmissions } from "@shared/mezatonline-lib/repositories/auctions";
import {
  listCatalogImages,
  listCatalogItems,
  listCatalogReviews,
  readCatalogItem,
} from "@shared/mezatonline-lib/repositories/catalog-items";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";
import { isCatalogItemId } from "@shared/mezatonline-lib/services/catalog-draft";
import { generateRandomUUID } from "@shared/utils/generate-random-uuid";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { SellerItemsPage } from "@/app/views/seller-items/seller-items-page";

import {
  changeItemVisibility,
  moveItemImage,
  removeItemImage,
  saveItem,
  submitItemForReview,
} from "../../seller-items/actions";

export default async function AccountItemsRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    imageError?: string;
    item?: string;
    lot?: string;
    review?: string;
    saved?: string;
    visibility?: string;
  }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const search = await searchParams;
  const lot = lotSlug(search.lot);
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in?lot=${lot}`);
  const { client, userId } = session;
  const itemId = search.item;
  if (itemId !== undefined && !isCatalogItemId(itemId)) notFound();

  const [{ data: items, error: itemsError }, selected] = await Promise.all([
    listCatalogItems(client, userId),
    itemId ? readCatalogItem(client, userId, itemId) : null,
  ]);
  if (selected && !selected.data && !selected.error) notFound();
  const item = selected?.data ?? null;
  const [gallery, reviews, submissions] = item
    ? await Promise.all([
        listCatalogImages(client, `${userId}/${item.id}`, item.image_order),
        listCatalogReviews(client, item.id),
        listAuctionSubmissions(client),
      ])
    : [null, null, null];
  const activeAuction = submissions?.data.find(
    ({ item_id, status }) => item_id === item?.id && status !== "rejected",
  );
  const locked =
    activeAuction &&
    activeAuction.status !== "draft" &&
    activeAuction.status !== "changes_requested";
  const editable =
    !item ||
    (!locked &&
      item.inventory_visibility !== "archived" &&
      (item.status === "draft" || item.status === "changes_requested"));
  const formItemId = item?.id ?? generateRandomUUID();

  return (
    <SellerItemsPage
      changeItemVisibility={changeItemVisibility}
      editable={editable}
      formItemId={formItemId}
      gallery={gallery}
      imageError={search.imageError === "1"}
      item={item}
      itemId={itemId}
      items={items}
      itemsError={Boolean(itemsError)}
      locale={locale}
      lot={lot}
      messages={getMessages(locale)}
      moveItemImage={moveItemImage}
      removeItemImage={removeItemImage}
      reviewFailed={search.review === "failed"}
      reviewSubmitted={search.review === "submitted"}
      reviews={reviews}
      saved={search.saved === "1"}
      saveItem={saveItem}
      selectedError={Boolean(selected?.error)}
      submitItemForReview={submitItemForReview}
      visibilityNotice={search.visibility}
    />
  );
}
