import { createClient } from "@supabase/supabase-js";

import type { Database } from "@internal/types/supabase";

import { ProfileSetupError } from "../repositories/profile/contract";

export type PortfolioAccessConfiguration = {
  url: string | undefined;
  secret: string | undefined;
};

export function createPortfolioAccessServer({ url, secret }: PortfolioAccessConfiguration) {
  if (!url || !secret) throw new ProfileSetupError();
  const client = createClient<Database>(url, secret, {
    auth: { autoRefreshToken: false, persistSession: false },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
  return { client, secret };
}
