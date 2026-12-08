import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ from: vi.fn(), getUser: vi.fn() }));

vi.mock("../../db/clients/server", () => ({
  createClient: async () => ({ auth: { getUser: mocks.getUser }, from: mocks.from }),
}));

import { openStudioCalendar } from "./studio-tasks";

describe("Studio calendar task storage", () => {
  const accountId = "calendar-owner";
  const taskId = "92b72784-42c0-4f97-a1ec-c69935c3bf59";

  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "today", id: accountId } },
      error: null,
    });
  });

  it("rejects a stale account header before opening task storage", async () => {
    await expect(openStudioCalendar("previous-owner")).resolves.toBeNull();
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("guards deletion by the verified owner and requested revision", async () => {
    const filters = {
      eq: vi.fn().mockImplementation(() => filters),
      maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
      select: vi.fn().mockImplementation(() => filters),
    };
    mocks.from.mockReturnValue({ delete: () => filters });
    const calendar = await openStudioCalendar(accountId);

    await expect(calendar?.changeTask({ action: "delete", id: taskId, revision: 3 })).resolves.toBe(
      "conflict",
    );
    expect(mocks.from).toHaveBeenCalledWith("studio_calendar_tasks");
    expect(filters.eq.mock.calls).toEqual([
      ["id", taskId],
      ["user_id", accountId],
      ["revision", 3],
    ]);
  });
});
