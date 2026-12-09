import type { listOwnedStores } from "../../repositories/auction-stores";

export type MarketplaceClient = Parameters<typeof listOwnedStores>[0];
