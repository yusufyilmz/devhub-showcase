import type { SupabaseClient } from "@supabase/supabase-js";

export const investigationFindings = [
  "no_issue",
  "insufficient_evidence",
  "policy_violation",
  "escalated",
] as const;

export type InvestigationFinding = (typeof investigationFindings)[number];

export type AuctionInvestigation = {
  cases: { createdAt: string; finding: InvestigationFinding; reason: string }[];
  endsAt: string;
  signals: string[];
  slug: string;
  startsAt: string;
  state: string;
  timeline: { at: string; detail: string; kind: string }[];
};

export function readAuctionInvestigation(client: SupabaseClient, slug: string) {
  return client.rpc("read_auction_investigation", { lot_slug: slug });
}

export function recordAuctionInvestigation(
  client: SupabaseClient,
  entry: { finding: InvestigationFinding; reason: string; slug: string },
) {
  return client.rpc("record_auction_investigation", {
    finding: entry.finding,
    lot_slug: entry.slug,
    reason: entry.reason,
  });
}
