"use server";

import { notFound, redirect } from "next/navigation";

import { getPageForgeDomains } from "@internal/lib/services/pageforge-domains";
import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { pageForgeIdSchema } from "@internal/types";

import {
  customDomainsEnabled,
  normalizePageForgeHostname,
} from "@/features/pageforge/publishing/domain-routing";
import { verifyPageForgeDomain } from "@/features/pageforge/publishing/verify-domain";

import { requirePageForgeBuilder } from "../../../../../features/pageforge/access/builder-access";
import { sitePath } from "../../../../../features/pageforge/routes";

function status(error: unknown) {
  if (error instanceof PageForgePersistenceError) {
    if (error.code === "P0002") notFound();
    if (error.code === "PFG01") return "premium";
    if (error.code === "PFG02") return "paused";
    if (error.code === "23505") return "duplicate";
    if (error.code === "23514" || error.code === "22023") return "invalid";
  }
  return "unavailable";
}

function claimHostname(form: FormData) {
  const raw = form.get("hostname");
  const hostname = typeof raw === "string" && normalizePageForgeHostname(raw);
  if (!hostname) throw new PageForgePersistenceError("22023");
  return hostname;
}

export async function changeDomain(
  siteId: string,
  action: "claim" | "verify" | "detach",
  form: FormData,
) {
  if (!customDomainsEnabled()) notFound();
  const builder = await requirePageForgeBuilder();
  const id = pageForgeIdSchema.parse(siteId);
  if (!(await builder.readSite(id))) notFound();
  const view = `${sitePath(id)}/domains`;
  const domains = await getPageForgeDomains();
  let result: string;
  try {
    if (action === "verify") {
      result = (await domains.verify(id, verifyPageForgeDomain)) ? "verified" : "pending";
    } else {
      await domains.change(id, action, action === "claim" ? claimHostname(form) : undefined);
      result = action === "claim" ? "pending" : "detached";
    }
  } catch (error) {
    result = status(error);
  }
  redirect(`${view}?result=${result}`);
}
