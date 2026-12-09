import type { SupabaseClient } from "@supabase/supabase-js";

export async function hasPilotScope(
  client: SupabaseClient,
  scope: "manage_roles" | "review_catalog" | "review_sellers",
) {
  const { data, error } = await client.rpc("has_pilot_scope", { required_scope: scope });
  return !error && data === true;
}
