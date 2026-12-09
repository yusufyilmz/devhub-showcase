"use server";

import { notFound, redirect } from "next/navigation";

import {
  type InvestigationFinding,
  investigationFindings,
  recordAuctionInvestigation,
} from "@shared/mezatonline-lib/repositories/auction-investigation";
import { hasPilotScope } from "@shared/mezatonline-lib/repositories/pilot-roles";
import { lotSlugRegex } from "@shared/mezatonline-lib/services/auction";

import { isLocale, type Locale } from "@mezatonline/i18n";

import { readVerifiedSession } from "@/app/auth/session";

export async function recordInvestigation(locale: Locale, form: FormData) {
  if (!isLocale(locale)) notFound();
  const session = await readVerifiedSession();
  if (!session || !(await hasPilotScope(session.client, "review_catalog"))) notFound();
  const slug = form.get("slug");
  const finding = form.get("finding");
  const reason = form.get("reason");
  const path = `/${locale}/admin/investigations`;
  if (
    typeof slug !== "string" ||
    !lotSlugRegex.test(slug) ||
    typeof finding !== "string" ||
    !investigationFindings.includes(finding as InvestigationFinding) ||
    typeof reason !== "string"
  ) {
    redirect(path);
  }
  const { data } = await recordAuctionInvestigation(session.client, {
    finding: finding as InvestigationFinding,
    reason,
    slug,
  });
  redirect(`${path}?slug=${slug}${data === finding ? "&saved=1" : ""}`);
}
