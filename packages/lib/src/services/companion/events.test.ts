import { describe, expect, it, vi } from "vitest";

import type { SupabaseDbClient } from "@shared/types/supabase";

import { readCompanionEvents } from "./events";

describe("companion notifications", () => {
  it("uses only the confirmed recipient and returns no job or profile text", async () => {
    const query = {
      eq: vi.fn().mockReturnThis(),
      limit: vi.fn().mockResolvedValue({
        data: [{ listing_id: "job", notified_at: "2026-12-01T10:00:00Z", private: "secret" }],
        error: null,
      }),
      not: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
    };
    const client = { from: vi.fn(() => query) } as unknown as SupabaseDbClient;
    const events = await readCompanionEvents(client, "owner");
    expect(query.eq).toHaveBeenCalledWith("user_id", "owner");
    expect(query.eq).toHaveBeenCalledWith("state", "new");
    expect(events).toEqual([{ id: "job", occurredAt: Date.parse("2026-12-01T10:00:00Z") }]);
  });
});
