import type { PageForgeDomainClaim } from "@internal/types";

import { discoveryClient } from "../../db/supabase";
import {
  finishPageForgeDomain,
  PageForgeDomainRepository,
  readPageForgeDomainRoute as readDomainRoute,
} from "../../repositories/pageforge/domains";
import { requirePageForgeSession } from "./session";

/** Site domains and route lookup */
export async function getPageForgeDomains() {
  const { client } = await requirePageForgeSession();
  const domains = new PageForgeDomainRepository(client);
  return {
    change: domains.change.bind(domains),
    read: domains.read.bind(domains),
    async verify(siteId: string, check: (claim: PageForgeDomainClaim) => Promise<boolean>) {
      const claim = await domains.read(siteId);
      if (!claim) return false;
      return finishPageForgeDomain(siteId, claim, await check(claim));
    },
  };
}

export async function readPageForgeDomainRoute(input: { hostname?: string; handle?: string }) {
  const client = discoveryClient();
  return client ? readDomainRoute(client, input) : null;
}
