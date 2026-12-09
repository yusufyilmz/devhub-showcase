import type { SupabaseClient } from "@supabase/supabase-js";

import { listCatalogImages } from "./catalog-items";

export type MarketplaceSaveKind = "auction" | "item" | "seller" | "watch";

export type SavedAuctionDetails = {
  ends_at: string;
  photo: string | null;
  seller: string | null;
  starts_at: string;
  status: "scheduled" | "open" | "closing" | "sold" | "unsold";
};

type AuctionCollectionRow = {
  ends_at: string | null;
  image_order: string[] | null;
  photo_folder: string | null;
  saved: boolean;
  seller: string | null;
  slug: string | null;
  starts_at: string | null;
  status: SavedAuctionDetails["status"] | null;
  target: string;
  title: string | null;
  watching: boolean;
};

export type AuctionWatchState = { active: boolean; target: string };

export type MarketplaceSave = {
  auction?: SavedAuctionDetails;
  kind: MarketplaceSaveKind;
  slug: string | null;
  target: string;
  title: string | null;
};
export type AuctionSaveState = { seller_id: string | null; saved: boolean; following: boolean };

export function readAuctionSaveState(client: SupabaseClient, target: string) {
  return client.rpc("read_auction_save_state", { target }).maybeSingle<AuctionSaveState>();
}

export async function readMarketplaceSaves(client: SupabaseClient) {
  const { data, error } = await client.rpc("read_marketplace_saves");
  return { data: Array.isArray(data) ? (data as MarketplaceSave[]) : null, error };
}

export function setMarketplaceSave(
  client: SupabaseClient,
  saveKind: MarketplaceSaveKind,
  target: string,
  enabled: boolean,
) {
  return saveKind === "watch"
    ? client.rpc("set_auction_watch", { enabled, target })
    : client.rpc("set_marketplace_save", { enabled, save_kind: saveKind, target });
}

export type MarketplaceEngagement = {
  active: boolean;
  control_target: string | null;
  total: number;
};

export function readMarketplaceEngagement(
  client: SupabaseClient,
  selection: { kind: "auction" | "item"; id: string } | { kind: "seller"; username: string },
) {
  return client
    .rpc("read_marketplace_engagement", {
      save_kind: selection.kind,
      ...("id" in selection ? { target: selection.id } : { target_username: selection.username }),
    })
    .maybeSingle<MarketplaceEngagement>();
}

export function readAuctionWatchState(client: SupabaseClient, slug: string) {
  return client
    .rpc("read_auction_watch_state", { lot_slug: slug })
    .maybeSingle<AuctionWatchState>();
}

export async function readAuctionCollections(client: SupabaseClient) {
  const { data, error } = await client.rpc("read_auction_collections");
  if (error || !Array.isArray(data)) return null;
  const collections = data as AuctionCollectionRow[];

  const rows = await Promise.all(
    collections.map(async (row) => {
      const entry = { slug: row.slug, target: row.target, title: row.title };
      const auction = await readSavedAuctionDetails(client, row);
      return [
        ...(row.saved ? [{ ...entry, auction, kind: "auction" as const }] : []),
        ...(row.watching ? [{ ...entry, auction, kind: "watch" as const }] : []),
      ];
    }),
  );
  return rows.flat();
}

async function readSavedAuctionDetails(
  client: SupabaseClient,
  row: AuctionCollectionRow,
): Promise<SavedAuctionDetails | undefined> {
  if (!row.starts_at || !row.ends_at || !row.status) return undefined;
  const images = row.photo_folder
    ? await listCatalogImages(client, row.photo_folder, row.image_order ?? [])
    : null;
  return {
    ends_at: row.ends_at,
    photo: images?.data?.[0]?.signedUrl ?? (row.slug === "clock" ? "/pilot-clock.jpg" : null),
    seller: row.seller,
    starts_at: row.starts_at,
    status: row.status,
  };
}
