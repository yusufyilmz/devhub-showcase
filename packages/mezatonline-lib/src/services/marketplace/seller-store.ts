import {
  attachListingToStore,
  createAuctionStore,
  listOwnedStores,
  listPublicStoreListings,
  readPublicStore,
  type StorePresentation,
  setStorePublished,
  updateStorePresentation,
} from "../../repositories/auction-stores";
import { defaultStorePresentation } from "./defaults";
import { isStorePresentation } from "./guards";
import type { MarketplaceClient } from "./types";

export function createSellerStore(
  client: MarketplaceClient,
  sellerId: string,
  fields: { id: string; slug: string; displayName: string },
) {
  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fields.slug) ||
    fields.slug.length < 3 ||
    fields.slug.length > 60 ||
    !fields.displayName.trim() ||
    fields.displayName.length > 120
  ) {
    throw new Error("Invalid store details");
  }
  return createAuctionStore(client, sellerId, {
    display_name: fields.displayName.trim(),
    draft_presentation: defaultStorePresentation,
    id: fields.id,
    slug: fields.slug,
  });
}

export function editStoreTheme(
  client: MarketplaceClient,
  sellerId: string,
  storeId: string,
  presentation: StorePresentation,
) {
  if (!isStorePresentation(presentation)) throw new Error("Invalid store presentation");
  return updateStorePresentation(client, sellerId, storeId, presentation);
}

export function publishSellerStore(client: MarketplaceClient, storeId: string, publish: boolean) {
  return setStorePublished(client, storeId, publish);
}

export function assignSellerListing(
  client: MarketplaceClient,
  sellerId: string,
  listingId: string,
  storeId: string,
) {
  return attachListingToStore(client, sellerId, listingId, storeId);
}

export async function readPublishedStorefront(client: MarketplaceClient, slug: string) {
  const store = await readPublicStore(client, slug);
  if (store.error || !store.data) return { listings: null, store };
  const listings = await listPublicStoreListings(client, store.data.id);
  return { listings, store };
}

export function readSellerStores(client: MarketplaceClient, sellerId: string) {
  return listOwnedStores(client, sellerId);
}
