import { z } from "zod";

import type { SupabaseDbClient } from "@internal/types/supabase";

const pageSize = 30;
const activityCursor = z
  .string()
  .max(100)
  .transform((value) => value.split("|"))
  .pipe(z.tuple([z.iso.datetime({ offset: true }), z.string().regex(/^[A-Za-z0-9_:-]{1,64}$/)]));

/** The job record remains the source of truth even without browser push. */
export async function readCompanionEvents(
  client: SupabaseDbClient,
  recipient: string,
  cursor: string | null = null,
) {
  const after = activityCursor.nullable().safeParse(cursor);
  if (!after.success) return null;
  const query = client
    .from("job_matches")
    .select("listing_id,notified_at")
    .eq("user_id", recipient)
    .eq("state", "new")
    .not("notified_at", "is", null);
  if (after.data) {
    // Preserve Postgres timestamp precision and break ties by ID. Earlier
    // notifications can disappear from the new list between requests.
    const [time, id] = after.data;
    query.or(`notified_at.lt."${time}",and(notified_at.eq."${time}",listing_id.gt."${id}")`);
  }
  const { data, error } = await query
    .order("notified_at", { ascending: false })
    .order("listing_id", { ascending: true })
    .range(0, pageSize);
  if (error) throw new Error("Cannot read job alerts");
  const events = data
    .slice(0, pageSize)
    .flatMap(({ listing_id, notified_at }) =>
      notified_at ? [{ id: listing_id, occurredAt: Date.parse(notified_at) }] : [],
    );
  const last = data[pageSize - 1];
  return {
    cursor:
      data.length > pageSize && last?.notified_at
        ? `${last.notified_at}|${last.listing_id}`
        : undefined,
    events,
  };
}
