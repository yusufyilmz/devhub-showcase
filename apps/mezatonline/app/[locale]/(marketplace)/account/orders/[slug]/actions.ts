"use server";

import { notFound, redirect } from "next/navigation";

import {
  recordOrderDelivery,
  simulateWinnerPayment,
} from "@shared/mezatonline-lib/repositories/auctions";
import { saveSellerReview } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { lotSlugRegex } from "@shared/mezatonline-lib/services/auction";
import { isCatalogItemId } from "@shared/mezatonline-lib/services/catalog-draft";

import { isLocale, type Locale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";

import { emitOperationalEvent } from "../../../../../telemetry";

function paymentEvent(error: unknown, data: string | null) {
  const declined = data === "declined";
  return {
    errorCode: error ? "payment_failed" : declined ? "declined" : undefined,
    event: error || declined ? "order.payment.failed" : "order.payment.completed",
    operation: "pay_order",
    outcome: error ? "failure" : declined ? "rejected" : "success",
  } as const;
}

export async function submitOrderPayment(
  locale: Locale,
  slug: string,
  request: string,
  form: FormData,
) {
  if (!isLocale(locale) || !lotSlugRegex.test(slug) || !isCatalogItemId(request)) notFound();
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in?lot=${slug}`);

  const path = `/${locale}/account/orders/${slug}`;
  const operation = form.get("operation");
  if (operation !== "pay" && operation !== "decline") redirect(`${path}?payment=failed`);
  const { data, error } = await simulateWinnerPayment(session.client, {
    decline: operation === "decline",
    request,
    slug,
  });
  if (!error && data === null) notFound();
  const payment = paymentEvent(error, data);
  await emitOperationalEvent({ ...payment, requestId: request });
  const notice = error ? "?payment=failed" : data === "declined" ? "?payment=declined" : "";
  redirect(`${path}${notice}`);
}

export async function submitOrderDelivery(locale: Locale, slug: string, form: FormData) {
  if (!isLocale(locale) || !lotSlugRegex.test(slug)) notFound();
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in?lot=${slug}`);
  const status = form.get("status");
  const note = form.get("note");
  const path = `/${locale}/account/orders/${slug}`;
  if (typeof status !== "string" || typeof note !== "string") redirect(`${path}?delivery=failed`);
  const { data, error } = await recordOrderDelivery(session.client, { note, slug, status });
  if (error || data !== status) {
    await emitOperationalEvent({
      errorCode: "delivery_failed",
      event: "order.delivery.failed",
      operation: "record_delivery",
      outcome: "failure",
      requestId: crypto.randomUUID(),
    });
  }
  redirect(`${path}?delivery=${!error && data === status ? "saved" : "failed"}`);
}

export async function submitWinnerReview(
  locale: Locale,
  lot: string,
  order: string,
  form: FormData,
) {
  if (!isLocale(locale) || !lotSlugRegex.test(lot) || !isCatalogItemId(order)) notFound();
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in?lot=${lot}`);

  const path = `/${locale}/account/orders/${lot}`;
  const operation = form.get("operation");
  const rating = form.get("rating");
  const note = form.get("note");
  const withdrawn = operation === "withdraw";
  if (!withdrawn && (operation !== "save" || typeof rating !== "string" || !/^[1-5]$/.test(rating)))
    redirect(`${path}?review=failed`);
  const { data, error } = await saveSellerReview(session.client, {
    body: typeof note === "string" ? note : "",
    order,
    stars: withdrawn ? null : Number(rating),
  });
  redirect(`${path}?review=${!error && data === true ? "saved" : "failed"}`);
}
