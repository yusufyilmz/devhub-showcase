import { describe, expect, it } from "vitest";

import { selectEvents } from "./events";

const job = {
  category: "jobs",
  id: "job",
  message: "Review job",
  occurredAt: 1,
  priority: 1,
  title: "Match",
};
describe("companion activity", () => {
  it("groups a burst, skips expired and duplicate events, keeps dismissed history", () => {
    const recent = { ...job, id: "recent", occurredAt: 2 };
    const important = { ...job, category: "account", id: "important", priority: 3 };
    const events = [job, job, recent, important, { ...job, expiresAt: 4, id: "old" }];
    expect(selectEvents(events, [], 5).current).toEqual(important);
    const result = selectEvents(events, ["important"], 5);
    expect(result.current).toEqual(recent);
    expect(result.group).toEqual(["recent", "job"]);
    expect(result.history).toHaveLength(3);
    expect(selectEvents(events, ["important", "job", "recent"], 5).current).toBeUndefined();
  });
});
