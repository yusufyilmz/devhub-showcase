import { type NextRequest, NextResponse } from "next/server.js";

import { createServerClient } from "@supabase/ssr";

import { type SupabasePublicEnv, supabaseConfig, supabaseConfigured } from "./config.ts";

export async function updateSession(request: NextRequest, env: SupabasePublicEnv) {
  let response = NextResponse.next({ request });
  if (!supabaseConfigured(env)) return response;
  const { url, key } = supabaseConfig(env);
  const supabase = createServerClient(url, key, {
    cookieOptions: { secure: process.env.NODE_ENV !== "development" },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookies) {
        for (const { name, value } of cookies) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookies) response.cookies.set(name, value, options);
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}
