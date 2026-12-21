import { type NextRequest, NextResponse } from "next/server";

import { type CookieMethodsServer, createServerClient } from "@supabase/ssr";

import type { Database } from "@internal/types/supabase";
import { supabaseConfig, supabaseConfigured } from "@mystudio/services/auth/config";

import { appConfig } from "../config";
import { env } from "../env";

// Cookies ignore ports. A dedicated name isolates Studio even on the same local hostname.
const cookieOptions = {
  httpOnly: true,
  name: appConfig.cookies.session.name,
  path: "/",
  sameSite: "lax" as const,
  secure: env.MYDEVPORTFOLIO_ORIGIN.startsWith("https:"),
};

export function sessionClient(cookies: CookieMethodsServer) {
  const { url, key } = supabaseConfig(env);
  return createServerClient<Database>(url, key, { cookieOptions, cookies });
}

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  if (
    !supabaseConfigured(env) ||
    !request.cookies.getAll().some(({ name }) => name.startsWith(cookieOptions.name))
  )
    return response;
  const client = sessionClient({
    getAll: () => request.cookies.getAll(),
    setAll(changes, headers) {
      for (const { name, value } of changes) request.cookies.set(name, value);
      response = NextResponse.next({ request });
      for (const { name, value, options } of changes) response.cookies.set(name, value, options);
      for (const [name, value] of Object.entries(headers ?? {})) response.headers.set(name, value);
    },
  });
  await client.auth.getClaims();
  return response;
}
