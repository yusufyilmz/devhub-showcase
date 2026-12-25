import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

/** Server credentials for privileged billing operations only. */
export type BillingServiceSettings = {
  url?: string;
  serviceRoleKey?: string;
};

/** Server-only Supabase client for host billing adapters */
export function billingServiceClient(settings: BillingServiceSettings) {
  return createClient(
    z.url().parse(settings.url),
    z.string().min(20).parse(settings.serviceRoleKey),
    {
      auth: { autoRefreshToken: false, persistSession: false },
      global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
    },
  );
}
