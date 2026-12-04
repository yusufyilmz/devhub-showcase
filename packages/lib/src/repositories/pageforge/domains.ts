import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

import { env } from "@shared/env";

import { discoveryClient } from "../../db/supabase";
import type { Database, SupabaseDbClient } from "../../types";
import { PageForgePersistenceError } from "./drafts";

const routeSchema = z.object({ active: z.boolean(), handle: z.string(), hostname: z.string() });
const claimSchema = z.object({
  active: z.boolean(),
  challenge: z.uuid(),
  hostname: z.string(),
  verifiedUntil: z.string().nullable(),
});
export type PageForgeDomainClaim = z.output<typeof claimSchema>;

export class PageForgeDomainRepository {
  constructor(private readonly client: SupabaseDbClient) {}

  async read(siteId: string) {
    const { data, error } = await this.client.rpc("pageforge_domain_claim", {
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data ? claimSchema.parse(data) : null;
  }

  async change(siteId: string, kind: "claim" | "detach", hostname?: string) {
    const { error } = await this.client.rpc("pageforge_change_domain", {
      hostname,
      operation: kind,
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
  }
}

export async function readPageForgeDomainRoute(input: {
  hostname?: string;
  target_handle?: string;
}) {
  const client = discoveryClient();
  if (!client) return null;
  const { data, error } = await client.rpc("pageforge_domain_route", input);
  if (error) throw new PageForgePersistenceError(error.code);
  return data ? routeSchema.parse(data) : null;
}

export async function finishPageForgeDomain(
  siteId: string,
  claim: PageForgeDomainClaim,
  matches: boolean,
) {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new PageForgePersistenceError("42501");
  const verified = createClient<Database>(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await verified.rpc("pageforge_finish_domain", {
    challenge: claim.challenge,
    hostname: claim.hostname,
    matches,
    target_site: siteId,
  });
  if (error) throw new PageForgePersistenceError(error.code);
  return data;
}
