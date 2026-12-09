import { createBrowserClient } from "@supabase/ssr";

export type SupabaseBrowserConfig = { key: string; url: string };

export function supabaseBrowser({ key, url }: SupabaseBrowserConfig) {
  return createBrowserClient(url, key);
}
