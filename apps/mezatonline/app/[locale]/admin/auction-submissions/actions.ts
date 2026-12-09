"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";

import {
  decideAuctionSubmission,
  setAuctionItemHold,
} from "@shared/mezatonline-lib/repositories/auctions";
import { hasPilotScope } from "@shared/mezatonline-lib/repositories/pilot-roles";
import { isCatalogItemId } from "@shared/mezatonline-lib/services/catalog-draft";

import { isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";

export async function moderateAuction(form: FormData) {
  const locale = form.get("locale");
  if (typeof locale !== "string" || !isLocale(locale)) notFound();
  const session = await readVerifiedSession();
  if (!session || !(await hasPilotScope(session.client, "review_catalog"))) notFound();
  const path = `/${locale}/admin/auction-submissions`;
  const id = form.get("id");
  const decision = form.get("decision");
  const revision = form.get("revision");
  const reason = form.get("reason");
  if (
    !isCatalogItemId(id) ||
    (decision !== "approved" &&
      decision !== "changes_requested" &&
      decision !== "rejected" &&
      decision !== "hold" &&
      decision !== "clear-hold") ||
    typeof revision !== "string" ||
    !/^[1-9]\d{0,8}$/.test(revision) ||
    typeof reason !== "string" ||
    !reason.trim() ||
    reason.trim().length > 1000
  )
    redirect(`${path}?notice=failed`);
  const request = { id, reason, revision: Number(revision) };
  const { data, error } =
    decision === "hold" || decision === "clear-hold"
      ? await setAuctionItemHold(session.client, { ...request, held: decision === "hold" })
      : await decideAuctionSubmission(session.client, { ...request, decision });
  revalidatePath("/[locale]/(marketplace)/[username]", "page");
  revalidatePath(`/${locale}/account/auctions`);
  redirect(`${path}?notice=${!error && data === true ? "decision" : "failed"}`);
}
