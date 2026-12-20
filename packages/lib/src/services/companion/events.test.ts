import { describe, expect, it, vi } from "vitest";

import type { SupabaseDbClient } from "@internal/types/supabase";

import { readCompanionEvents } from "./events";

const timestamp = "2026-12-01T10:00:00.123456+00:00";

function setup() {
  const query = {
    eq: vi.fn().mockReturnThis(),
    not: vi.fn().mockReturnThis(),
    or: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    range: vi.fn(),
    select: vi.fn().mockReturnThis(),
  };
  const client = { from: vi.fn(() => query) } as unknown as SupabaseDbClient;
  return { client, query };
}

describe("companion notifications", () => {
  it("uses only the confirmed recipient and returns no job or profile text", async () => {
    const { client, query } = setup();
    query.range.mockResolvedValue({
      data: [{ listing_id: "job", notified_at: timestamp, private: "secret" }],
      error: null,
    });
    const page = await readCompanionEvents(client, "owner");
    expect(query.eq).toHaveBeenCalledWith("user_id", "owner");
    expect(query.eq).toHaveBeenCalledWith("state", "new");
    expect(query.range).toHaveBeenCalledWith(0, 30);
    expect(page?.events).toEqual([{ id: "job", occurredAt: Date.parse(timestamp) }]);
    expect(page?.cursor).toBeUndefined();
  });

  it("continues after the last returned match when an earlier match leaves the feed", async () => {
    const { client, query } = setup();
    const rows = Array.from({ length: 31 }, (_, i) => ({
      listing_id: String(i).padStart(64, "0"),
      notified_at: timestamp,
    }));
    query.range.mockResolvedValueOnce({ data: rows, error: null });
    const first = await readCompanionEvents(client, "owner");
    expect(query.order).toHaveBeenNthCalledWith(1, "notified_at", { ascending: false });
    expect(query.order).toHaveBeenNthCalledWith(2, "listing_id", { ascending: true });
    expect(query.or).not.toHaveBeenCalled();
    expect(first?.events).toHaveLength(30);
    expect(first?.cursor).toBeTruthy();

    // All notifications share a timestamp. An offset would skip row 31 after a dismissal.
    const last = rows[29]?.listing_id;
    query.range.mockResolvedValueOnce({ data: rows.slice(30), error: null });
    const next = await readCompanionEvents(client, "owner", first?.cursor);
    expect(query.or).toHaveBeenCalledWith(
      `notified_at.lt."${timestamp}",and(notified_at.eq."${timestamp}",listing_id.gt."${last}")`,
    );
    expect(query.range).toHaveBeenLastCalledWith(0, 30);
    expect(next?.cursor).toBeUndefined();
    expect(next?.events.map((event) => event.id)).toEqual([rows[30]?.listing_id]);
  });
});
