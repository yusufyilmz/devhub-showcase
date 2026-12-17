import { storage } from "@shared/config/storage";

import { accountPreferenceSession } from "./accountPreferenceSession";
import { localStorageBase, sessionStorageBase } from "./browserStorage";

type Side = "left" | "right";
export type TipSettings = { enabled: boolean; seen: string[]; last: number; day?: string };

const agentKey = (agent: string, setting: string) =>
  `${storage.agentCompanion}:${encodeURIComponent(agent)}:${setting}`;

type Layout = { x: number; y: number; size?: number; hidden?: boolean };
const accountAgent = (agent?: string) => agent === "studio" || agent === "portfolio";
const tipPreference = (key: string) => {
  const guide = key.slice(storage.agentCompanion.length + 1, -":feature-tips".length);
  const agent = decodeURIComponent(guide).split(":")[0];
  return accountAgent(agent) ? `tips:${agent}` : undefined;
};
const isFraction = (value: unknown): value is number =>
  typeof value === "number" && value >= 0 && value <= 1;

function activityData(input: unknown) {
  const value = input as { read?: unknown; until?: unknown; updatedAt?: unknown } | null;
  return {
    read: Array.isArray(value?.read)
      ? value.read.filter((id): id is string => typeof id === "string").slice(-100)
      : [],
    until: typeof value?.until === "number" ? value.until : 0,
    updatedAt: typeof value?.updatedAt === "number" ? value.updatedAt : 0,
  };
}

export const companionStorage = {
  announced(scope: string) {
    return activityData(localStorageBase.readJSON(agentKey(scope, "announced"))).read;
  },
  markAnnounced(scope: string, id: string) {
    const read = [...this.announced(scope), id].slice(-100);
    localStorageBase.writeJSON(agentKey(scope, "announced"), { read });
  },
  readActivity(scope: string) {
    const local = activityData(localStorageBase.readJSON(agentKey(scope, "activity")));
    const remote = activityData(
      accountPreferenceSession.scope() === scope
        ? accountPreferenceSession.get("activity:studio")
        : null,
    );
    const [older, latest] = remote.updatedAt > local.updatedAt ? [local, remote] : [remote, local];
    const recent = new Set(latest.read);
    const read = [...older.read.filter((id) => !recent.has(id)), ...recent].slice(-100);
    return { read, until: latest.until };
  },
  readLayout(agent: string): Layout | undefined {
    const value =
      accountAgent(agent) && accountPreferenceSession.active()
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
    const preference = tipPreference(key);
    const accountEnabled =
      preference && accountPreferenceSession.active()
        ? accountPreferenceSession.get(preference) !== false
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
    const preference = tipPreference(key);
    if (preference) accountPreferenceSession.update(preference, enabled);
  },
  shownTip(key: string) {
    sessionStorageBase.setItem(key, String(this.tipCount(key) + 1));
  },
  tipCount(key: string) {
    return Number(sessionStorageBase.getItem(key)) || 0;
  },
  tipsKey: (guide: string) => `${storage.agentCompanion}:${encodeURIComponent(guide)}:feature-tips`,
  writeActivity(scope: string, data: { read: string[]; until: number }) {
    const next = { ...data, updatedAt: Date.now() };
    localStorageBase.writeJSON(agentKey(scope, "activity"), next);
    if (accountPreferenceSession.scope() === scope)
      accountPreferenceSession.update("activity:studio", {
        ...next,
        read: next.read.filter((id) => /^[A-Za-z0-9_:-]{1,64}$/.test(id)).slice(-100),
      });
  },
  writeLayout(agent: string, layout: Layout) {
    if (!accountAgent(agent) || !accountPreferenceSession.update(`layout:${agent}`, layout)) {
      localStorageBase.writeJSON(agentKey(agent, "layout"), layout);
      accountPreferenceSession.refresh();
    }
  },
  writeSide: (agent: string, side: Side) => localStorageBase.setItem(agentKey(agent, "side"), side),
  writeTips: (key: string, value: TipSettings) => localStorageBase.writeJSON(key, value),
};
