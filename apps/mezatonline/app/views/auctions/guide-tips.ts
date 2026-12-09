import { lotSlugRegex } from "@shared/mezatonline-lib/services/auction";

import type { AuctionGuideSettings } from "../../runtime/storage";

type GuideRoute = "account" | "auction" | "browse" | "selling";
type GuideRouteContext = GuideRoute | "checkout";
type TipId = "bid" | "browse" | "profile" | "save" | "sell" | "watched";

type GuideTip = {
  audience: "everyone" | "member";
  destination: string;
  id: TipId;
  priority: number;
  route: GuideRoute | "any";
};

export type GuideEvent = { kind: "watched-auction-starting"; slug: string; startsAt: string };

const tips = [
  { audience: "member", destination: "", id: "watched", priority: 100, route: "any" },
  {
    audience: "member",
    destination: "/profile#saved-auctions",
    id: "save",
    priority: 50,
    route: "auction",
  },
  { audience: "everyone", destination: "#main-content", id: "bid", priority: 40, route: "auction" },
  {
    audience: "member",
    destination: "/profile#profile-settings",
    id: "profile",
    priority: 30,
    route: "account",
  },
  {
    audience: "member",
    destination: "/listing-policy",
    id: "sell",
    priority: 20,
    route: "selling",
  },
  { audience: "everyone", destination: "/auctions", id: "browse", priority: 10, route: "browse" },
] as const satisfies readonly GuideTip[];

const dayDuration = 24 * 60 * 60 * 1_000;

export function guideRoute(path: string, hasPilotLot: boolean): GuideRouteContext {
  if (path.startsWith("/account/orders/")) return "checkout";
  if (path.startsWith("/auctions/") || (path === "" && hasPilotLot)) return "auction";
  if (path === "/profile") return "account";
  if (path === "/account/items" || path === "/account/auctions") return "selling";
  return "browse";
}

export function todaySettings(settings: AuctionGuideSettings, now: number) {
  const day = Math.floor(now / dayDuration);
  return settings.day === day ? settings : { ...settings, day, seen: [] };
}

function watchedAuctionPath(event: GuideEvent | undefined, now: number) {
  if (!event || !lotSlugRegex.test(event.slug)) return undefined;
  const starts = Date.parse(event.startsAt);
  if (!(starts > now && starts <= now + dayDuration)) return undefined;
  return `/auctions/${event.slug}`;
}

// Adapted from DevHub's route-aware selection and daily seen-tip tracking.
export function selectGuideTip({
  event,
  now,
  route,
  settings,
  signedIn,
}: {
  event?: GuideEvent;
  now: number;
  route: GuideRouteContext;
  settings: AuctionGuideSettings;
  signedIn: boolean;
}) {
  const { enabled, seen, snoozedUntil } = todaySettings(settings, now);
  if (!enabled || now < snoozedUntil || seen.length >= 3 || route === "checkout") return undefined;

  const watched = watchedAuctionPath(event, now);
  const eligible = tips
    .filter((tip) => signedIn || tip.audience === "everyone")
    .filter((tip) => tip.route === route || (tip.id === "watched" && watched))
    .filter((tip) => !seen.includes(tip.id))
    .sort((first, second) => second.priority - first.priority);
  const tip = eligible[0];
  return (
    tip && { ...tip, destination: tip.id === "watched" && watched ? watched : tip.destination }
  );
}
