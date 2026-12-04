"use server";

import { notFound, redirect } from "next/navigation";

import { PageForgePersistenceError } from "@shared/lib/repositories/pageforge";
import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { sitePath } from "@/services/pageforge/builder-paths";
import {
  customDomainsEnabled,
  normalizePageForgeHostname,
} from "@/services/pageforge/domain-routing";
import { getPageForgeDomainRepository } from "@/services/pageforge/get-draft-repository";
import { verifyPageForgeDomain } from "@/services/pageforge/verify-domain";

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
  const repository = await getPageForgeDomainRepository();
  let result: string;
  try {
    if (action === "verify") {
      const claim = await repository.read(id);
      result = claim && (await verifyPageForgeDomain(id, claim)) ? "verified" : "pending";
    } else {
      await repository.change(id, action, action === "claim" ? claimHostname(form) : undefined);
      result = action === "claim" ? "pending" : "detached";
    }
  } catch (error) {
    result = status(error);
  }
  redirect(`${view}?result=${result}`);
}
