import { notFound } from "next/navigation";

import { supabaseConfig } from "@shared/mezatonline-lib/db/config";
import { supabaseServer } from "@shared/mezatonline-lib/db/server";
import { loadAuctionLotPage, lotSlugRegex } from "@shared/mezatonline-lib/services/auction";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { LotPage } from "@/app/views/home/lot-page";

import { placeOffer, updateAuctionSave } from "../../../actions";

export default async function ApprovedAuctionRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ save?: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !lotSlugRegex.test(slug)) notFound();
  const save = (await searchParams).save;
  const supabase = await supabaseServer();
  const session = supabase && (await supabase.auth.getClaims());
  const buyerId = session?.data?.claims?.sub;
  const data = await loadAuctionLotPage(supabase, slug, buyerId);
  if (supabase && !data.auctionError && !data.auction) notFound();
  const messages = getMessages(locale);
  return (
    <LotPage
      auction={data.auction}
      auctionError={data.auctionError}
      buyerId={buyerId}
      canonical
      dbUnavailable={!supabase}
      likeCount={data.likeCount}
      locale={locale}
      lot={slug}
      messages={messages}
      photos={data.photos}
      placeOffer={placeOffer}
      realtimeConfig={buyerId ? supabaseConfig() : null}
      reputation={data.reputation}
      saveAction={updateAuctionSave.bind(null, locale, slug)}
      saveError={lotSaveError(messages, save, data.saveLoadError, data.watchLoadError)}
      saveState={data.saveState}
      watch={data.watch}
    />
  );
}

function lotSaveError(
  messages: ReturnType<typeof getMessages>,
  save: string | undefined,
  saveLoadError?: unknown,
  watchLoadError?: unknown,
) {
  if (save === "failed") return messages.marketplaceSaves.saveFailed;
  if (saveLoadError || watchLoadError) return messages.marketplaceSaves.loadFailed;
  return undefined;
}
