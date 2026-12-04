import { Resolver } from "node:dns/promises";

import { z } from "zod";

import {
  finishPageForgeDomain,
  type PageForgeDomainClaim,
} from "@shared/lib/repositories/pageforge-domains";

import { env } from "@/env";

const projectDomain = z.object({
  customEnvironmentId: z.string().nullish(),
  gitBranch: z.string().nullish(),
  name: z.string(),
  projectId: z.string(),
  redirect: z.string().nullish(),
  verified: z.boolean(),
});

async function ownsDomain(claim: PageForgeDomainClaim) {
  const resolver = new Resolver({ timeout: 2500, tries: 1 });
  try {
    const records = await resolver.resolveTxt(`_pageforge.${claim.hostname}`);
    return records.some((chunks) => chunks.join("") === `pageforge=${claim.challenge}`);
  } catch (error) {
    if (
      typeof error === "object" &&
      error &&
      "code" in error &&
      (error.code === "ENODATA" || error.code === "ENOTFOUND")
    )
      return false;
    throw error;
  }
}

async function vercelReady(hostname: string) {
  const {
    PAGEFORGE_VERCEL_PROJECT_ID: project,
    PAGEFORGE_VERCEL_TEAM_ID: team,
    PAGEFORGE_VERCEL_TOKEN: token,
  } = env;
  if (!project || !token) throw new Error("Domain verification unavailable");
  const host = encodeURIComponent(hostname);
  const get = (path: string) => {
    const endpoint = new URL(path, "https://api.vercel.com");
    if (team) endpoint.searchParams.set("teamId", team);
    return fetch(endpoint, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
  };
  const [projectCheck, dnsCheck] = await Promise.all([
    get(`/v9/projects/${encodeURIComponent(project)}/domains/${host}`),
    get(`/v6/domains/${host}/config`),
  ]);
  if (projectCheck.status === 404 || dnsCheck.status === 404) return false;
  if (!projectCheck.ok || !dnsCheck.ok) throw new Error("Domain verification unavailable");
  const attached = projectDomain.parse(await projectCheck.json());
  const config = z.object({ misconfigured: z.boolean() }).parse(await dnsCheck.json());
  return (
    attached.name === hostname &&
    attached.projectId === project &&
    attached.verified &&
    !attached.redirect &&
    !attached.gitBranch &&
    !attached.customEnvironmentId &&
    !config.misconfigured
  );
}

export async function verifyPageForgeDomain(siteId: string, claim: PageForgeDomainClaim) {
  const matched = (await ownsDomain(claim)) && (await vercelReady(claim.hostname));
  return finishPageForgeDomain(siteId, claim, matched);
}
