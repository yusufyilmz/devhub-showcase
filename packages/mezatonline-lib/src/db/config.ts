import { env } from "@shared/env/mezatonline";

export function supabaseConfig() {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { key, url } : null;
}
