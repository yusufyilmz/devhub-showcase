import { cookies } from "next/headers.js";
import { cache } from "react";

import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseJsClient } from "@supabase/supabase-js";

import { type SupabasePublicEnv, supabaseConfig } from "./config.ts";

/** One cookie-bound client for the current request. */
export function createClient<Database = unknown>(env: SupabasePublicEnv) {
  const { url, key } = supabaseConfig(env);
  return createCookieClient<Database>(url, key);
}

const createCookieClient = cache(async <Database = unknown>(url: string, key: string) => {
  const cookieStore = await cookies();

  return createServerClient<Database>(url, key, {
    cookieOptions: { secure: process.env.NODE_ENV !== "development" },
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // The `setAll` method was called from a Server Component.
          // This can be ignored if you have middleware refreshing
          // user sessions.
        }
      },
    },
  });
});

/** Stateless server client for bearer-token verification. Never persists sessions. */
export function createRequestClient<Database = unknown>(env: SupabasePublicEnv, token?: string) {
  const { url, key } = supabaseConfig(env);
  return createSupabaseJsClient<Database>(url, key, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
    global: token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
  });
}
