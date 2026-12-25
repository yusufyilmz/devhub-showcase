import { type NextRequest, NextResponse } from "next/server.js";

import { createServerClient } from "@supabase/ssr";

import { type SupabasePublicEnv, supabaseConfig, supabaseConfigured } from "./config.ts";

/** Refresh the signed-in session and propagate cookies */
export async function updateSession(request: NextRequest, env: SupabasePublicEnv) {
  let response = NextResponse.next({ request });
  if (!supabaseConfigured(env)) return response;
  const { url, key } = supabaseConfig(env);
  const supabase = createServerClient(url, key, {
    cookieOptions: { secure: process.env.NODE_ENV !== "development" },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookies, headers) {
        for (const { name, value } of cookies) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookies) response.cookies.set(name, value, options);
        // Cache headers keep a refreshed session cookie out of shared caches.
        for (const [name, value] of Object.entries(headers ?? {}))
          response.headers.set(name, value);
      },
    },
  });
  // Verifies the token signature locally when the project uses asymmetric keys.
  await supabase.auth.getClaims();
  return response;
}
