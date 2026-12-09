"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  type SellerApplicationDetails,
  submitSellerApplication,
} from "@shared/mezatonline-lib/repositories/seller-applications";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";

import { defaultLocale, getMessages, isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";

export type SellerApplicationState = { error: string; details?: SellerApplicationDetails };

function formText(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function applyToSell(
  _state: SellerApplicationState,
  form: FormData,
): Promise<SellerApplicationState> {
  const requestedLocale = formText(form, "locale");
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const messages = getMessages(locale);
  const session = await readVerifiedSession();
  if (!session) return { error: messages.auth.noSession };

  const details: SellerApplicationDetails = {
    business_name: formText(form, "businessName") || null,
    city: formText(form, "city"),
    display_name: formText(form, "displayName"),
    seller_type: "business",
  };
  if (
    !details.display_name ||
    details.display_name.length > 120 ||
    !details.city ||
    details.city.length > 80 ||
    !details.business_name ||
    details.business_name.length > 160
  ) {
    return { details, error: messages.sellerApplication.invalid };
  }

  const { error } = await submitSellerApplication(session.client, session.userId, details);
  if (error && error.code !== "23505")
    return { details, error: messages.sellerApplication.submitError };

  const path = `/${locale}/account/business-verification`;
  revalidatePath(`/${locale}/seller-application`);
  revalidatePath(path);
  redirect(`${path}?lot=${lotSlug(form.get("lot"))}`);
}
