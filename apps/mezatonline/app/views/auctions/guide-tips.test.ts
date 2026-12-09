import { describe, expect, it } from "vitest";

import { guideRoute, selectGuideTip, todaySettings } from "./guide-tips";

const now = Date.parse("2026-11-24T12:00:00Z");
const settings = { day: -1, enabled: true, seen: [], snoozedUntil: 0 };
const event = {
  kind: "watched-auction-starting",
  slug: "pilot-lot",
  startsAt: "2026-11-24T13:00:00Z",
} as const;

describe("auction guide tips", () => {
  it("shows public guidance to guests and watch-specific guidance only to members", () => {
    const context = { event, now, route: "auction", settings } as const;
    expect(selectGuideTip({ ...context, signedIn: false })?.id).toBe("bid");
    expect(selectGuideTip({ ...context, signedIn: true })).toMatchObject({
      destination: "/auctions/pilot-lot",
      id: "watched",
    });
  });

  it("ignores missing, invalid, out-of-range, or already started watched auctions", () => {
    const context = { now, route: "auction", settings, signedIn: true } as const;
    for (const candidate of [
      undefined,
      { ...event, slug: "//external.invalid" },
      { ...event, startsAt: "invalid" },
      { ...event, startsAt: "2026-11-24T11:00:00Z" },
      { ...event, startsAt: "2026-11-26T12:00:00Z" },
    ]) {
      expect(selectGuideTip({ ...context, event: candidate })?.id).toBe("save");
    }
  });

  it("honors the daily cap, seen tips, snooze and mute", () => {
    const today = todaySettings(settings, now);
    const context = { event, now, route: "auction", signedIn: true } as const;
    expect(selectGuideTip({ ...context, settings: { ...today, seen: ["watched"] } })?.id).toBe(
      "save",
    );
    for (const preferences of [
      { ...today, enabled: false },
      { ...today, seen: ["browse", "sell", "profile"] },
      { ...today, snoozedUntil: now + 1 },
    ]) {
      expect(selectGuideTip({ ...context, settings: preferences })).toBeUndefined();
    }
    const nextDay = now + 86_400_000;
    expect(
      selectGuideTip({ ...context, now: nextDay, settings: { ...today, seen: ["save"] } })?.id,
    ).toBe("save");
  });

  it("handles the legacy lot query and never selects a tip during checkout", () => {
    expect(guideRoute("", true)).toBe("auction");
    expect(guideRoute("/auctions", false)).toBe("browse");
    const route = guideRoute("/account/orders/clock", false);
    expect(selectGuideTip({ event, now, route, settings, signedIn: true })).toBeUndefined();
  });
});
