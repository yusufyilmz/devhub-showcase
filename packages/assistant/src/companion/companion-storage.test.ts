// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";

import { accountPreferenceSession } from "./account-preference-session";
import { companionStorage } from "./companion-storage";

describe("companion activity preferences", () => {
  afterEach(() => {
    accountPreferenceSession.load(undefined);
    localStorage.clear();
  });

  it("restores dismissals and snooze on a fresh device only for the verified account", () => {
    accountPreferenceSession.load({}, "owner");
    companionStorage.writeActivity("owner", { read: ["job-1"], until: 123 });
    const saved = accountPreferenceSession.get("activity:studio");
    localStorage.clear();
    accountPreferenceSession.load({ "activity:studio": saved }, "owner");
    expect(companionStorage.readActivity("owner")).toEqual({ read: ["job-1"], until: 123 });
    accountPreferenceSession.load({}, "other");
    expect(companionStorage.readActivity("other")).toEqual({ read: [], until: 0 });
    companionStorage.writeActivity("owner", { read: ["job-2"], until: 456 });
    expect(accountPreferenceSession.get("activity:studio")).toBeUndefined();
  });

  it("keeps neutral host preferences out of Studio account settings", () => {
    const settings = {};
    accountPreferenceSession.load(settings, "owner");
    const layout = { x: 1, y: 0 };
    const key = companionStorage.tipsKey("neutral:demo");
    companionStorage.writeLayout("neutral", layout);
    companionStorage.writeTips(key, { enabled: false, last: 0, seen: [] });
    companionStorage.setTipsEnabled(key, false);
    expect(settings).toEqual({});
    expect(companionStorage.readLayout("neutral")).toMatchObject(layout);
    expect(companionStorage.readTips(key)?.enabled).toBe(false);
  });

  it("keeps the most recent account changes when the local history is already full", () => {
    const read = Array.from({ length: 100 }, (_, i) => String(i));
    companionStorage.writeActivity("owner", { read, until: 123 });
    accountPreferenceSession.load(
      {
        "activity:studio": { read: ["99", "100"], until: 0, updatedAt: Date.now() + 1000 },
      },
      "owner",
    );
    const restored = companionStorage.readActivity("owner");
    expect(restored.until).toBe(0);
    expect(restored.read).toEqual([...read.slice(1), "100"]);
  });
});
