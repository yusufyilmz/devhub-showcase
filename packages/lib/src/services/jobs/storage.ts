import { createClient } from "@supabase/supabase-js";

import type { Database } from "@internal/types/supabase";

export type JobStorageSettings = {
  serviceRoleKey?: string;
  url?: string;
};

export function createJobStorageClient({ url, serviceRoleKey }: JobStorageSettings) {
  if (!url || !serviceRoleKey) throw new Error("Job storage unavailable.");
  return createClient<Database>(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
