import { notFound, redirect } from "next/navigation";

import {
  readOrderDelivery,
  readOrderDeliveryActions,
  readParticipantOrder,
} from "@shared/mezatonline-lib/repositories/auctions";
import { readWinnerReview } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { lotSlugRegex } from "@shared/mezatonline-lib/services/auction";
import { generateRandomUUID } from "@shared/utils/generate-random-uuid";

import { getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";
import { WinnerOrderPage } from "@/app/views/profile/winner-order-page";

import { submitOrderDelivery, submitOrderPayment, submitWinnerReview } from "./actions";

export default async function WinnerOrderRoute({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<{ delivery?: string; payment?: string; review?: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !lotSlugRegex.test(slug)) notFound();
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in?lot=${slug}`);

  const { data, error } = await readParticipantOrder(session.client, slug);
  if (error) {
    return (
      <WinnerOrderPage
        action={submitOrderPayment.bind(null, locale, slug, generateRandomUUID())}
        loadError
        locale={locale}
        messages={getMessages(locale)}
        slug={slug}
      />
    );
  }
  if (!data) notFound();

  const [{ delivery, payment, review: reviewStatus }, review, events, actions] = await Promise.all([
    searchParams,
    data.participant === "buyer" && data.status === "completed"
      ? readWinnerReview(session.client, slug)
      : null,
    readOrderDelivery(session.client, slug),
    readOrderDeliveryActions(session.client, slug),
  ]);
  return (
    <WinnerOrderPage
      action={submitOrderPayment.bind(null, locale, slug, generateRandomUUID())}
      delivery={{
        action: submitOrderDelivery.bind(null, locale, slug),
        actions: Array.isArray(actions.data) ? actions.data : [],
        events: Array.isArray(events.data) ? events.data : [],
        status: delivery,
      }}
      locale={locale}
      messages={getMessages(locale)}
      order={data}
      payment={payment}
      review={
        review?.data
          ? {
              action: submitWinnerReview.bind(null, locale, slug, review.data.auction_id),
              data: review.data,
              status: reviewStatus,
            }
          : undefined
      }
      sale={data.participant === "seller"}
      slug={slug}
    />
  );
}
