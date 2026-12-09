import { notFound } from "next/navigation";

import { supabaseServer } from "@shared/mezatonline-lib/db/server";
import {
  listCatalogImages,
  readPublicMemberItem,
} from "@shared/mezatonline-lib/repositories/catalog-items";
import {
  readAuctionWatchState,
  readMarketplaceEngagement,
} from "@shared/mezatonline-lib/repositories/marketplace-saves";
import { readSellerReputation } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";
import { isCatalogItemId } from "@shared/mezatonline-lib/services/catalog-draft";
import { isMemberUsername } from "@shared/mezatonline-lib/services/marketplace";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { MemberItemPage } from "@/app/views/profile/member-item-page";

import { updateMemberSave } from "../../../../actions";
export default async function MemberItemRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; username: string; item: string }>;
  searchParams?: Promise<{ save?: string }>;
}) {
  const { item, locale, username } = await params;
  if (!isLocale(locale) || !isMemberUsername(username) || !isCatalogItemId(item)) notFound();
  const client = await supabaseServer();
  if (!client) notFound();
  const { data, error } = await readPublicMemberItem(client, username, item);
  if (error) throw new Error("Could not load member inventory item");
  if (!data) notFound();
  const [images, engagement, reputation] = await Promise.all([
    listCatalogImages(client, data.photoFolder, data.imageOrder),
    readMarketplaceEngagement(client, { id: data.id, kind: "item" }),
    readSellerReputation(client, { username }),
  ]);
  const watch =
    engagement.data?.control_target && data.auctionSlug
      ? await readAuctionWatchState(client, data.auctionSlug)
      : null;
  const messages = getMessages(locale);
  const saveFailed = (await searchParams)?.save === "failed";
  return (
    <MemberItemPage
      engagement={{
        action: updateMemberSave.bind(null, locale, username, data.id),
        error: saveFailed
          ? messages.marketplaceSaves.saveFailed
          : engagement.error || watch?.error
            ? messages.marketplaceSaves.loadFailed
            : undefined,
        state: engagement.data,
      }}
      item={data}
      locale={locale}
      lot={lotSlug(data.auctionSlug)}
      messages={messages}
      photos={images.data?.flatMap(({ signedUrl }) => (signedUrl ? [signedUrl] : [])) ?? []}
      photosUnavailable={Boolean(images.error)}
      reputation={reputation.data}
      username={username}
      watch={watch?.data}
    />
  );
}
