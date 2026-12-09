import type { SupabaseClient } from "@supabase/supabase-js";

export type SellerReputation = {
  average_stars: number | null;
  completed_sales: number;
  progress: { min_average: number; min_reviews: number; min_sales: number } | null;
  review_count: number;
  reviews: { body: string | null; date: string; id: string; stars: number }[];
  verified: boolean;
};

export type WinnerReview = {
  auction_id: string;
  body: string | null;
  stars: number | null;
};

export function readSellerReputation(
  client: SupabaseClient,
  selection: { username: string } | { lot: string },
) {
  return client
    .rpc(
      "read_seller_reputation",
      "lot" in selection ? { target_lot: selection.lot } : { target_username: selection.username },
    )
    .maybeSingle<SellerReputation>();
}

export function readWinnerReview(client: SupabaseClient, lot: string) {
  return client.rpc("read_winner_review", { target_slug: lot }).maybeSingle<WinnerReview>();
}

export function saveSellerReview(
  client: SupabaseClient,
  review: { body: string; order: string; stars: number | null },
) {
  return client.rpc("save_seller_review", {
    note: review.body,
    rating: review.stars,
    target_order: review.order,
  });
}

export function moderateMarketplaceTrust(
  client: SupabaseClient,
  decision: { note: string; operation: string; subject: string },
) {
  return client.rpc("moderate_marketplace_trust", decision);
}
