"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";

import { hasPilotScope } from "@shared/mezatonline-lib/repositories/pilot-roles";
import { decideSellerApplication } from "@shared/mezatonline-lib/repositories/seller-applications";
import { moderateMarketplaceTrust } from "@shared/mezatonline-lib/repositories/seller-reputation";
import { lotSlug } from "@shared/mezatonline-lib/services/auction";

import { isLocale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";

export async function reviewSeller(form: FormData) {
  const locale = form.get("locale");
  if (typeof locale !== "string" || !isLocale(locale)) notFound();

  const session = await readVerifiedSession();
  if (!session || !(await hasPilotScope(session.client, "review_sellers"))) notFound();

  const path = `/${locale}/admin/seller-review`;
  const returnTo = `${path}?lot=${lotSlug(form.get("lot"))}`;
  const applicantId = form.get("applicantId");
  const status = form.get("status");
  if (
    typeof applicantId !== "string" ||
    !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(applicantId) ||
    (status !== "verified" && status !== "rejected")
  ) {
    redirect(`${returnTo}&review=failed`);
  }

  const { data, error } = await decideSellerApplication(session.client, applicantId, status);
  if (error || !data) redirect(`${returnTo}&review=failed`);
  revalidatePath(path);
  redirect(`${returnTo}&review=saved`);
}

export async function recordTrustDecision(form: FormData) {
  const locale = form.get("locale");
  if (typeof locale !== "string" || !isLocale(locale)) notFound();
  const session = await readVerifiedSession();
  if (!session || !(await hasPilotScope(session.client, "manage_roles"))) notFound();

  const operation = form.get("operation");
  const subject = form.get("subject");
  const note = form.get("note");
  const path = `/${locale}/admin/seller-review?lot=${lotSlug(form.get("lot"))}`;
  if (typeof operation !== "string" || typeof subject !== "string" || typeof note !== "string")
    redirect(`${path}&trust=failed`);

  const { data, error } = await moderateMarketplaceTrust(session.client, {
    note,
    operation,
    subject: subject.trim(),
  });
  redirect(`${path}&trust=${!error && data === true ? "saved" : "failed"}`);
}
