import type { SupabaseDbClient } from "@shared/types/supabase";

/** The job record remains the source of truth even without browser push. */
export async function readCompanionEvents(client: SupabaseDbClient, recipient: string) {
  const { data, error } = await client
    .from("job_matches")
    .select("listing_id,notified_at")
    .eq("user_id", recipient)
    .eq("state", "new")
    .not("notified_at", "is", null)
    .order("notified_at", { ascending: false })
    .limit(30);
  if (error) throw new Error("Cannot read job alerts");
  return data.flatMap(({ listing_id, notified_at }) =>
    notified_at ? [{ id: listing_id, occurredAt: Date.parse(notified_at) }] : [],
  );
}
