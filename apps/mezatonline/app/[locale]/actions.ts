"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { supabaseServer } from "@shared/mezatonline-lib/db/server";
import { setMarketplaceSave } from "@shared/mezatonline-lib/repositories/marketplace-saves";
import { lotSlug, lotSlugRegex, type OfferState } from "@shared/mezatonline-lib/services/auction";
import { isMemberUsername } from "@shared/mezatonline-lib/services/marketplace";
import { parseOffer, submitOffer } from "@shared/mezatonline-lib/services/offers";

import {
  createTranslator,
  defaultLocale,
  isLocale,
  type Locale,
  localizeOfferState,
} from "@mezatonline/i18n";

import { localTestLoginCredentials, localTestLoginEnabled } from "@/app/auth/local-test-login";
import { authCallbackPath, googleAuthOrigin, oauthLotCookie } from "@/app/auth/oauth";
import { readVerifiedSession } from "@/app/auth/session";

import { emitOperationalEvent } from "../telemetry";

const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

function readLocale(form: FormData): Locale {
  const value = String(form.get("locale") ?? defaultLocale);
  return isLocale(value) ? value : defaultLocale;
}

export async function placeOffer(_state: OfferState, form: FormData): Promise<OfferState> {
  const locale = readLocale(form);
  const t = createTranslator(locale);
  const offer = parseOffer(form);
  if (!offer) {
    return {
      message: t("auth.invalidOfferAmount"),
      status: "error",
    };
  }

  const supabase = await supabaseServer();
  if (!supabase) {
    return {
      message: t("auth.noDatabase"),
      retryable: true,
      status: "error",
    };
  }
  const session = await supabase.auth.getClaims();
  if (!session.data?.claims.sub) {
    return {
      message: t("auth.noSession"),
      retryable: true,
      status: "error",
    };
  }

  const result = await submitOffer(supabase, offer);
  const failed = result.status === "error" && result.code === "unknown";
  await emitOperationalEvent({
    errorCode: result.status === "error" ? result.code : undefined,
    event:
      result.status === "success"
        ? "auction.offer.accepted"
        : failed
          ? "auction.offer.failed"
          : "auction.offer.rejected",
    operation: "place_auction_offer",
    outcome: result.status === "success" ? "success" : failed ? "failure" : "rejected",
    requestId: offer.request,
  });
  revalidatePath(`/${locale}`);
  return localizeOfferState(result, locale);
}

export async function signIn(_state: OfferState, form: FormData): Promise<OfferState> {
  const locale = readLocale(form);
  const t = createTranslator(locale);
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const requestId = crypto.randomUUID();
  const supabase = await supabaseServer();
  if (!supabase) {
    await emitOperationalEvent({
      errorCode: "not_configured",
      event: "auth.sign_in.failed",
      operation: "sign_in",
      outcome: "failure",
      requestId,
    });
    return {
      message: t("auth.pilotNotConfigured"),
      status: "error",
    };
  }
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    await emitOperationalEvent({
      errorCode: error.code === "email_not_confirmed" ? "email_unconfirmed" : "invalid_credentials",
      event: "auth.sign_in.failed",
      operation: "sign_in",
      outcome: "failure",
      requestId,
    });
    return {
      message: t(
        error.code === "email_not_confirmed" ? "auth.emailUnconfirmed" : "auth.invalidCredentials",
      ),
      status: "error",
    };
  }
  if (!data.user?.email_confirmed_at) {
    await supabase.auth.signOut({ scope: "local" });
    await emitOperationalEvent({
      errorCode: "email_unconfirmed",
      event: "auth.sign_in.failed",
      operation: "sign_in",
      outcome: "failure",
      requestId,
    });
    return { message: t("auth.emailUnconfirmed"), status: "error" };
  }
  await emitOperationalEvent({
    event: "auth.sign_in.completed",
    operation: "sign_in",
    outcome: "success",
    requestId,
  });
  const lot = lotSlug(form.get("lot"));
  redirect(`/${locale}?lot=${lot}`);
}

export async function signInWithLocalTest(form: FormData) {
  const locale = readLocale(form);
  const lot = lotSlug(form.get("lot"));
  const failed = `/${locale}/sign-in?lot=${lot}&auth=failed`;
  if (!localTestLoginEnabled()) redirect(failed);

  const credentials = localTestLoginCredentials();
  if (!credentials) redirect(failed);

  const supabase = await supabaseServer();
  if (!supabase) redirect(failed);

  const { data, error } = await supabase.auth.signInWithPassword(credentials);
  if (error) redirect(failed);
  if (!data.user?.email_confirmed_at) {
    await supabase.auth.signOut({ scope: "local" });
    redirect(failed);
  }
  redirect(`/${locale}?lot=${lot}`);
}

export async function signInWithGoogle(form: FormData) {
  const locale = readLocale(form);
  const lot = lotSlug(form.get("lot"));
  const failed = `/${locale}/sign-in?lot=${lot}&auth=failed`;
  const origin = googleAuthOrigin();
  if (!origin) redirect(failed);

  const supabase = await supabaseServer();
  if (!supabase) redirect(failed);
  const path = authCallbackPath(locale);
  const { data, error } = await supabase.auth.signInWithOAuth({
    options: { redirectTo: `${origin}${path}` },
    provider: "google",
  });
  if (error || !data.url) redirect(failed);
  (await cookies()).set(oauthLotCookie, lot, {
    httpOnly: true,
    maxAge: 600,
    path,
    sameSite: "lax",
    secure: origin.startsWith("https:"),
  });
  redirect(data.url);
}

export async function signOutAction(form: FormData) {
  const locale = readLocale(form);
  const supabase = await supabaseServer();
  await supabase?.auth.signOut({ scope: "local" });
  redirect(`/${locale}`);
}

export async function updateMarketplaceSave(form: FormData) {
  const requestedLocale = form.get("locale");
  const locale =
    typeof requestedLocale === "string" && isLocale(requestedLocale)
      ? requestedLocale
      : defaultLocale;
  const lot = lotSlug(form.get("lot"));
  const path = form.get("fromProfile") === "true" ? `/${locale}/profile` : `/${locale}`;
  const destination = `${path}?lot=${lot}`;
  await updateSave(form, locale, lot, destination);
}

export async function updateAuctionSave(locale: Locale, lot: string, form: FormData) {
  if (!isLocale(locale) || !lotSlugRegex.test(lot)) redirect(`/${defaultLocale}`);
  await updateSave(form, locale, lot, `/${locale}/auctions/${lot}`);
}

export async function updateMemberSave(
  locale: Locale,
  username: string,
  item: string | null,
  form: FormData,
) {
  if (!isLocale(locale) || !isMemberUsername(username) || (item !== null && !uuid.test(item))) {
    redirect(`/${defaultLocale}`);
  }

  const destination = `/${locale}/${username}${item ? `/items/${item}` : ""}`;
  await updateSave(form, locale, lotSlug(undefined), destination);
}

async function updateSave(form: FormData, locale: Locale, lot: string, destination: string) {
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in?lot=${lot}`);

  const failure = `${destination}${destination.includes("?") ? "&" : "?"}save=failed`;
  const kind = form.get("kind");
  const target = form.get("target");
  const enabled = form.get("enabled");
  if (
    (kind !== "auction" && kind !== "item" && kind !== "seller" && kind !== "watch") ||
    typeof target !== "string" ||
    !uuid.test(target) ||
    (enabled !== "true" && enabled !== "false")
  ) {
    redirect(failure);
  }

  const { data, error } = await setMarketplaceSave(
    session.client,
    kind,
    target,
    enabled === "true",
  );
  redirect(error || data !== true ? failure : destination);
}
