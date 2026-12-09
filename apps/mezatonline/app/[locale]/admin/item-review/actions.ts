"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";

import { reviewCatalogItem } from "@shared/mezatonline-lib/repositories/catalog-items";
import { hasPilotScope } from "@shared/mezatonline-lib/repositories/pilot-roles";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";
import { isCatalogItemId } from "@shared/mezatonline-lib/services/catalog-draft";

import { isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";

export async function decideItem(form: FormData) {
  const locale = form.get("locale");
  if (typeof locale !== "string" || !isLocale(locale)) notFound();

  const session = await readVerifiedSession();
  if (!session || !(await hasPilotScope(session.client, "review_catalog"))) notFound();

  const path = `/${locale}/admin/item-review`;
  const returnTo = `${path}?lot=${lotSlug(form.get("lot"))}`;
  const itemId = form.get("itemId");
  const decision = form.get("decision");
  const note = form.get("note");
  const revision = form.get("revision");
  if (
    !isCatalogItemId(itemId) ||
    (decision !== "approved" && decision !== "rejected" && decision !== "changes_requested") ||
    typeof note !== "string" ||
    note.trim().length > 1000 ||
    typeof revision !== "string" ||
    !/^[1-9]\d{0,8}$/.test(revision)
  ) {
    redirect(`${returnTo}&review=failed`);
  }

  const result = await reviewCatalogItem(session.client, itemId, decision, note, Number(revision));
  if (result.error || result.data !== true) redirect(`${returnTo}&review=failed`);
  revalidatePath(path);
  revalidatePath(`/${locale}/account/items`);
  redirect(`${returnTo}&review=saved`);
}
