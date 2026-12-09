import type { SupabaseClient } from "@supabase/supabase-js";

export function readAuction(client: SupabaseClient, slug: string) {
  return client.rpc("read_auction", { lot_slug: slug });
}

export function placeAuctionOffer(
  client: SupabaseClient,
  offer: {
    target: string;
    kind: "bid" | "buy_now";
    amount: number;
    request: string;
  },
) {
  return client.rpc("place_auction_offer", {
    amount: offer.amount,
    offer_kind: offer.kind,
    request_key: offer.request,
    target: offer.target,
  });
}

export type CatalogListing = {
  auction_status: "scheduled" | "open" | "closing" | "sold" | "unsold";
  category: string;
  ends_at: string;
  price_kurus: number;
  seller_name: string;
  slug: string;
  title: string;
};

type AuctionFilters = {
  auction_filter: string;
  category_filter: string;
  max_price: number | null;
  page_index: number;
  search_text: string;
  seller_filter: string;
  sort_order: string;
};

export async function discoverCatalog(client: SupabaseClient, filters: AuctionFilters) {
  const { data, error } = await client.rpc("discover_catalog", filters);
  return { data: Array.isArray(data) ? (data as CatalogListing[]) : null, error };
}

export async function discoverApprovedAuctions(
  client: SupabaseClient,
  filters: AuctionFilters & { ending_only?: boolean },
) {
  const { data, error } = await client.rpc("discover_approved_auctions", filters);
  return { data: Array.isArray(data) ? (data as CatalogListing[]) : null, error };
}

export type AuctionSubmissionTerms = {
  buyNow: number | null;
  ends: string;
  increment: number;
  opening: number;
  reserve: number | null;
  starts: string;
};

export type AuctionSubmissionStatus =
  | "draft"
  | "pending_review"
  | "changes_requested"
  | "rejected"
  | "approved"
  | "scheduled"
  | "live"
  | "sold"
  | "unsold";

export type AuctionSubmission = Omit<AuctionSubmissionTerms, "buyNow"> & {
  auction_slug: string | null;
  buy_now: number | null;
  category: string;
  description: string;
  history: { id: number; status: AuctionSubmissionStatus; reason: string }[];
  id: string;
  image_order: string[];
  item_id: string;
  photo_folder: string;
  revision: number;
  status: AuctionSubmissionStatus;
  title: string;
};

export type AuctionSubmissionDecision = "approved" | "changes_requested" | "rejected";

export async function listAuctionSubmissions(client: SupabaseClient, reviewQueue = false) {
  const { data, error } = await client.rpc("read_auction_submissions", {
    review_queue: reviewQueue,
  });
  return { data: Array.isArray(data) ? (data as AuctionSubmission[]) : [], error };
}

export function saveAuctionSubmission(
  client: SupabaseClient,
  request: { id: string; itemId: string; sendForReview: boolean; terms: AuctionSubmissionTerms },
) {
  return client.rpc("save_auction_submission", {
    request_id: request.id,
    send_for_review: request.sendForReview,
    target_item: request.itemId,
    terms: request.terms,
  });
}

export function decideAuctionSubmission(
  client: SupabaseClient,
  request: { decision: AuctionSubmissionDecision; id: string; reason: string; revision: number },
) {
  return client.rpc("decide_auction_submission", {
    decision: request.decision,
    expected_revision: request.revision,
    reason: request.reason,
    request_id: request.id,
  });
}

type OrderCostBreakdown = {
  buyerTotal: number;
  commission: number;
  price: number;
  sellerTotal: number;
  shipping: number;
  tax: number;
};

export type MemberOrder = {
  breakdown?: OrderCostBreakdown;
  amount_kurus: number;
  created_at: string;
  kind: "purchase" | "sale";
  slug: string;
  title: string;
};

export async function readMemberOrderHistory(client: SupabaseClient) {
  const { data, error } = await client.rpc("read_member_order_history");
  return { data: Array.isArray(data) ? (data as MemberOrder[]) : null, error };
}

export async function readAuctionItemHolds(client: SupabaseClient) {
  const { data, error } = await client.rpc("read_auction_item_holds");
  const holds = Array.isArray(data) ? (data as { item_id: string; reason: string }[]) : [];
  return { byItem: new Map(holds.map(({ item_id, reason }) => [item_id, reason])), error };
}

export function setAuctionItemHold(
  client: SupabaseClient,
  hold: { id: string; held: boolean; reason: string; revision: number },
) {
  return client.rpc("set_auction_item_hold", {
    expected_revision: hold.revision,
    next_held: hold.held,
    reason: hold.reason,
    request_id: hold.id,
  });
}

export type WinnerOrder = {
  breakdown?: OrderCostBreakdown;
  amount_kurus: number;
  payment_source: "simulated" | "provider" | null;
  status:
    | "awaiting_payment"
    | "paid"
    | "fulfillment"
    | "shipped"
    | "delivered"
    | "completed"
    | "disputed"
    | "cancelled"
    | "refunded";
  title: string;
};

export type DeliveryEvent = {
  created_at: string;
  event_id: number;
  next_status: WinnerOrder["status"];
  note: string;
  previous_status: WinnerOrder["status"];
};

export type ParticipantOrder = WinnerOrder & { participant: "buyer" | "seller" | "operator" };

export function readWinnerOrder(client: SupabaseClient, slug: string) {
  return client.rpc("read_winner_order", { target_slug: slug }).maybeSingle<WinnerOrder>();
}

export function readParticipantOrder(client: SupabaseClient, slug: string) {
  return client
    .rpc("read_participant_order", { target_slug: slug })
    .maybeSingle<ParticipantOrder>();
}

export function readOrderDelivery(client: SupabaseClient, slug: string) {
  return client.rpc("read_order_delivery", { target_slug: slug }).returns<DeliveryEvent[]>();
}

export function readOrderDeliveryActions(client: SupabaseClient, slug: string) {
  return client.rpc("read_order_delivery_actions", { target_slug: slug }).returns<string[]>();
}

export function recordOrderDelivery(
  client: SupabaseClient,
  delivery: { slug: string; status: string; note: string },
) {
  return client.rpc("record_order_delivery", {
    next_status: delivery.status,
    note: delivery.note,
    target_slug: delivery.slug,
  });
}

export function simulateWinnerPayment(
  client: SupabaseClient,
  payment: { slug: string; request: string; decline: boolean },
) {
  return client.rpc("simulate_winner_payment", {
    payment_request: payment.request,
    simulate_decline: payment.decline,
    target_slug: payment.slug,
  });
}
