import type { SupabaseClient } from "@supabase/supabase-js";

import type { UiThemeSettings } from "./theme-settings";

export type StorePresentation = {
  layout: "classic" | "grid";
  accent: "indigo" | "teal" | "amber";
  theme?: UiThemeSettings;
};

export type AuctionStore = {
  id: string;
  seller_id: string;
  slug: string;
  display_name: string;
  state: "draft" | "published" | "unpublished";
  draft_presentation: StorePresentation;
  published_presentation: StorePresentation | null;
};

export type PublicAuctionStore = Pick<
  AuctionStore,
  "id" | "slug" | "display_name" | "published_presentation"
>;

export function listOwnedStores(client: SupabaseClient, sellerId: string) {
  return client
    .from("auction_stores")
    .select("id,seller_id,slug,display_name,state,draft_presentation,published_presentation")
    .eq("seller_id", sellerId)
    .order("created_at", { ascending: false })
    .overrideTypes<AuctionStore[]>();
}

export function createAuctionStore(
  client: SupabaseClient,
  sellerId: string,
  store: { id: string; slug: string; display_name: string; draft_presentation: StorePresentation },
) {
  return client
    .from("auction_stores")
    .insert({ ...store, seller_id: sellerId })
    .select("id")
    .single();
}

export function updateStorePresentation(
  client: SupabaseClient,
  sellerId: string,
  storeId: string,
  presentation: StorePresentation,
) {
  return client
    .from("auction_stores")
    .update({ draft_presentation: presentation })
    .eq("id", storeId)
    .eq("seller_id", sellerId)
    .select("id")
    .maybeSingle();
}

export function setStorePublished(client: SupabaseClient, storeId: string, publish: boolean) {
  return client.rpc("set_auction_store_published", {
    should_publish: publish,
    store_id: storeId,
  });
}

export function listPublicStores(client: SupabaseClient) {
  return client
    .from("public_auction_stores")
    .select("id,slug,display_name,published_presentation")
    .order("slug")
    .overrideTypes<PublicAuctionStore[]>();
}

export function readPublicStore(client: SupabaseClient, slug: string) {
  return client
    .from("public_auction_stores")
    .select("id,slug,display_name,published_presentation")
    .eq("slug", slug)
    .maybeSingle<PublicAuctionStore>();
}

export type PublicStoreListing = {
  id: string;
  store_id: string;
  title: string;
  description: string;
  category: string;
  status: "approved";
};

export function listPublicStoreListings(client: SupabaseClient, storeId: string) {
  return client
    .from("catalog_items")
    .select("id,store_id,title,description,category,status")
    .eq("store_id", storeId)
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .overrideTypes<PublicStoreListing[]>();
}

export function attachListingToStore(
  client: SupabaseClient,
  sellerId: string,
  itemId: string,
  storeId: string,
) {
  return client
    .from("catalog_items")
    .update({ store_id: storeId })
    .eq("id", itemId)
    .eq("seller_id", sellerId)
    .select("id")
    .maybeSingle();
}
