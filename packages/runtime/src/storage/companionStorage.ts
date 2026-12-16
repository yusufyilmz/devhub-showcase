import { storage } from "@shared/config/storage";

import { accountPreferenceSession } from "./accountPreferenceSession";
import { localStorageBase, sessionStorageBase } from "./browserStorage";

type Side = "left" | "right";
export type TipSettings = { enabled: boolean; seen: string[]; last: number; day?: string };

const agentKey = (agent: string, setting: string) =>
  `${storage.agentCompanion}:${encodeURIComponent(agent)}:${setting}`;

type Layout = { x: number; y: number; size?: number; hidden?: boolean };
const tipPreference = (key: string) => {
  const guide = key.slice(storage.agentCompanion.length + 1, -":feature-tips".length);
  return `tips:${decodeURIComponent(guide).split(":")[0]}`;
};
const isFraction = (value: unknown): value is number =>
  typeof value === "number" && value >= 0 && value <= 1;

export const companionStorage = {
  readActivity(scope: string) {
    const value = localStorageBase.readJSON(agentKey(scope, "activity")) as {
      read?: unknown;
      until?: unknown;
    } | null;
    return {
      read: Array.isArray(value?.read)
        ? value.read.filter((id): id is string => typeof id === "string").slice(-100)
        : [],
      until: typeof value?.until === "number" ? value.until : 0,
    };
  },
  readLayout(agent: string): Layout | undefined {
    const value = accountPreferenceSession.active()
      ? accountPreferenceSession.get(`layout:${agent}`)
      : localStorageBase.readJSON(agentKey(agent, "layout"));
    if (!value || typeof value !== "object") return undefined;
    const { x, y, size, hidden } = value as Partial<Layout>;
    if (!isFraction(x) || !isFraction(y)) return undefined;
    return {
      ...(hidden === true && { hidden: true }),
      size:
        typeof size === "number" && Number.isFinite(size)
          ? Math.min(208, Math.max(48, Math.round(size)))
          : undefined,
      x,
      y,
    };
  },
  readSide: (agent: string): Side =>
    !accountPreferenceSession.active() &&
    localStorageBase.getItem(agentKey(agent, "side")) === "right"
      ? "right"
      : "left",
  readTips(key: string): TipSettings | null {
    const value = localStorageBase.readJSON(key);
    const accountEnabled = accountPreferenceSession.active()
      ? accountPreferenceSession.get(tipPreference(key)) !== false
      : undefined;
    if (!value || typeof value !== "object")
      return accountEnabled === undefined ? null : { enabled: accountEnabled, last: 0, seen: [] };
    const { day, enabled, last, seen } = value as Partial<TipSettings>;
    return {
      day: typeof day === "string" ? day : undefined,
      enabled: accountEnabled ?? enabled !== false,
      last: typeof last === "number" && Number.isFinite(last) ? last : 0,
      seen:
        day === new Date().toDateString() && Array.isArray(seen)
          ? seen.filter((id) => typeof id === "string")
          : [],
    };
  },
  setTipsEnabled(key: string, enabled: boolean) {
    accountPreferenceSession.update(tipPreference(key), enabled);
  },
  shownTip(key: string) {
    sessionStorageBase.setItem(key, String(this.tipCount(key) + 1));
  },
  tipCount(key: string) {
    return Number(sessionStorageBase.getItem(key)) || 0;
  },
  tipsKey: (guide: string) => `${storage.agentCompanion}:${encodeURIComponent(guide)}:feature-tips`,
  writeActivity(scope: string, data: { read: string[]; until: number }) {
    localStorageBase.writeJSON(agentKey(scope, "activity"), data);
  },
  writeLayout(agent: string, layout: Layout) {
    if (!accountPreferenceSession.update(`layout:${agent}`, layout)) {
      localStorageBase.writeJSON(agentKey(agent, "layout"), layout);
      accountPreferenceSession.refresh();
    }
  },
  writeSide: (agent: string, side: Side) => localStorageBase.setItem(agentKey(agent, "side"), side),
  writeTips: (key: string, value: TipSettings) => localStorageBase.writeJSON(key, value),
};
