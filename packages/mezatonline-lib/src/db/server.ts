import { cookies } from "next/headers";

import { createServerClient } from "@supabase/ssr";

import { supabaseConfig } from "./config";

export async function supabaseServer() {
  const config = supabaseConfig();
  if (!config) return null;

  const cookieStore = await cookies();
  return createServerClient(config.url, config.key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(updates) {
        try {
          for (const { name, value, options } of updates) cookieStore.set(name, value, options);
        } catch {
          // The proxy refreshes cookies when rendering a read-only Server Component.
        }
      },
    },
  });
}
