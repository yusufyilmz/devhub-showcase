import { createBrowserClient } from "@supabase/ssr";

import { supabaseConfig } from "../config";

export function createClient<Database = unknown>() {
  const { url, key } = supabaseConfig();
  return createBrowserClient<Database>(url, key);
}
