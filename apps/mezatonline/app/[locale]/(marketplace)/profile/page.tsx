import { notFound, redirect } from "next/navigation";

import { readMemberOrderHistory } from "@shared/mezatonline-lib/repositories/auctions";
import {
  readAuctionCollections,
  readMarketplaceSaves,
} from "@shared/mezatonline-lib/repositories/marketplace-saves";
import { readProfile } from "@shared/mezatonline-lib/repositories/profiles";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { ProfilePage } from "@/app/views/profile/profile-page";

import { updateMarketplaceSave } from "../../actions";
import { submitPrivacyRequestAction, updateProfile } from "./actions";

export default async function ProfileRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ lot?: string; privacy?: string; save?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const search = await searchParams;
  const lot = lotSlug(search.lot);
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in?lot=${lot}`);

  const messages = getMessages(locale);
  const [{ data, error }, saves, orders, auctions] = await Promise.all([
    readProfile(session.client, session.userId),
    readMarketplaceSaves(session.client),
    readMemberOrderHistory(session.client),
    readAuctionCollections(session.client),
  ]);

  return (
    <ProfilePage
      error={error?.message ?? null}
      locale={locale}
      lot={lot}
      messages={messages}
      orders={orders.data}
      privacyAction={submitPrivacyRequestAction.bind(null, locale)}
      privacyStatus={search.privacy}
      profile={data}
      saveAction={updateMarketplaceSave}
      saveFailed={search.save === "failed"}
      saves={
        saves.data && auctions
          ? [
              ...saves.data.filter((entry: { kind: string }) => entry.kind !== "auction"),
              ...auctions,
            ]
          : saves.data
      }
      updateProfile={updateProfile}
      watchlistFailed={!auctions}
    />
  );
}
