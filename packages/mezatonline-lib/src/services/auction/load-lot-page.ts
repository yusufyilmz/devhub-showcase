import { readAuction } from "../../repositories/auctions";
import { listCatalogImages } from "../../repositories/catalog-items";
import {
  type AuctionSaveState,
  type AuctionWatchState,
  readAuctionSaveState,
  readAuctionWatchState,
  readMarketplaceEngagement,
} from "../../repositories/marketplace-saves";
import { readSellerReputation, type SellerReputation } from "../../repositories/seller-reputation";
import type { Auction } from "./types";

type AuctionClient = Parameters<typeof readAuction>[0];

export type AuctionLotPageData = {
  auction: Auction | null;
  auctionError: boolean;
  likeCount?: number;
  photos: string[];
  reputation?: SellerReputation | null;
  saveLoadError?: unknown;
  saveState: AuctionSaveState | null;
  watch?: AuctionWatchState | null;
  watchLoadError?: unknown;
};

export async function loadAuctionLotPage(
  client: AuctionClient | null,
  lot: string,
  buyerId?: string,
): Promise<AuctionLotPageData> {
  const result = client ? await readAuction(client, lot) : null;
  const auction = (result?.data ?? null) as Auction | null;
  const [photos, saves, engagement, reputation, watch] = await Promise.all([
    loadLotPhotos(client, auction, lot),
    client && buyerId && auction ? readAuctionSaveState(client, auction.id) : null,
    client && auction
      ? readMarketplaceEngagement(client, { id: auction.id, kind: "auction" })
      : null,
    client && auction?.listing ? readSellerReputation(client, { lot }) : null,
    client && buyerId && auction ? readAuctionWatchState(client, lot) : null,
  ]);

  return {
    auction,
    auctionError: Boolean(result?.error),
    likeCount: engagement?.data?.total,
    photos,
    reputation: reputation?.data,
    saveLoadError: saves?.error,
    saveState: saves?.data ?? null,
    watch: watch?.data,
    watchLoadError: watch?.error,
  };
}

async function loadLotPhotos(client: AuctionClient | null, auction: Auction | null, lot: string) {
  if (lot === "clock" && !auction?.listing?.photoFolder) return ["/pilot-clock.jpg"];
  const folder = auction?.listing?.photoFolder;
  if (!client || !folder) return [];
  const images = await listCatalogImages(client, folder, auction.listing?.imageOrder ?? []);
  return images.data?.flatMap(({ signedUrl }) => (signedUrl ? [signedUrl] : [])) ?? [];
}
