import { localStorageBase } from "@shared/runtime/browser-storage";

export type AuctionGuideSettings = {
  day: number;
  enabled: boolean;
  seen: string[];
  snoozedUntil: number;
};

const key = "mezatonline_auction_guide_v1";
const defaults: AuctionGuideSettings = { day: -1, enabled: true, seen: [], snoozedUntil: 0 };

export const auctionGuideStorage = {
  read(): AuctionGuideSettings {
    const value = localStorageBase.readJSON(key);
    if (!value || typeof value !== "object") return defaults;
    const { day, enabled, seen, snoozedUntil } = value as Partial<AuctionGuideSettings>;
    return {
      day: typeof day === "number" && Number.isSafeInteger(day) ? day : defaults.day,
      enabled: enabled !== false,
      seen: Array.isArray(seen) ? seen.filter((tip) => typeof tip === "string") : [],
      snoozedUntil:
        typeof snoozedUntil === "number" && Number.isFinite(snoozedUntil) ? snoozedUntil : 0,
    };
  },
  write(settings: AuctionGuideSettings) {
    localStorageBase.writeJSON(key, settings);
  },
};
