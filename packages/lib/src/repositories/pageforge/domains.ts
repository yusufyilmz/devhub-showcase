import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

import { env } from "@internal/config/env";
import { type PageForgeDomainClaim, pageForgeDomainClaimSchema } from "@internal/types";
import type { Database, SupabaseDbClient } from "@internal/types/supabase";

import { PageForgePersistenceError } from "../../services/pageforge/errors";

const routeSchema = z.object({ active: z.boolean(), handle: z.string(), hostname: z.string() });
export class PageForgeDomainRepository {
  constructor(private readonly client: SupabaseDbClient) {}

  async read(siteId: string) {
    const { data, error } = await this.client.rpc("pageforge_domain_claim", {
      target_site: siteId,
    });
    if (error) throw new PageForgePersistenceError(error.code);
    return data ? pageForgeDomainClaimSchema.parse(data) : null;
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

export async function readPageForgeDomainRoute(
  client: SupabaseDbClient,
  input: { hostname?: string; handle?: string },
) {
  const { data, error } = await client.rpc("pageforge_domain_route", {
    hostname: input.hostname,
    target_handle: input.handle,
  });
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
