"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";

import { saveAuctionSubmission } from "@shared/mezatonline-lib/repositories/auctions";
import { parseAuctionTerms } from "@shared/mezatonline-lib/services/auction";
import { isCatalogItemId } from "@shared/mezatonline-lib/services/catalog-draft";

import { isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";

export async function saveSubmission(form: FormData) {
  const locale = form.get("locale");
  if (typeof locale !== "string" || !isLocale(locale)) notFound();
  const path = `/${locale}/account/auctions`;
  const session = await readVerifiedSession();
  if (!session) redirect(`/${locale}/sign-in`);
  const id = form.get("id");
  const itemId = form.get("itemId");
  const action = form.get("operation");
  if (
    !isCatalogItemId(id) ||
    !isCatalogItemId(itemId) ||
    (action !== "draft" && action !== "submit")
  ) {
    redirect(`${path}?notice=failed`);
  }
  const terms = parseAuctionTerms(form);
  if (!terms) redirect(`${path}?item=${itemId}&submission=${id}&notice=failed`);
  const { data, error } = await saveAuctionSubmission(session.client, {
    id,
    itemId,
    sendForReview: action === "submit",
    terms,
  });
  revalidatePath(`/${locale}/admin/auction-submissions`);
  redirect(
    `${path}?item=${itemId}&submission=${id}&notice=${!error && data === true ? action : "failed"}`,
  );
}
