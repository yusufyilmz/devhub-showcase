import { createClient } from "@supabase/supabase-js";

import { env } from "@internal/config/env";
import type { Database } from "@internal/types/supabase";

import { ProfileSetupError } from "../repositories/profile/contract";

export function discoveryClient() {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url && !key) return null;
  if (!url || !key) throw new ProfileSetupError();
  const client = createClient<Database>(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
    },
  });
  return client;
}
