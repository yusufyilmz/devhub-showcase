import { createBrowserClient } from "@supabase/ssr";

import { type SupabasePublicEnv, supabaseConfig } from "./config.ts";

/** Browser client with host settings */
export function createClient<Database = unknown>(env: SupabasePublicEnv) {
  const { url, key } = supabaseConfig(env);
  return createBrowserClient<Database>(url, key, {
    cookieOptions: {
      secure: process.env.NODE_ENV !== "development" || globalThis.location?.protocol === "https:",
    },
  });
}
