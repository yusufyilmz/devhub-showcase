import {
  type AccountPreferences,
  readAccountPreferences,
  saveAccountPreferences,
} from "../../repositories/account-preferences";
import { isAccountPreferences } from "./guards";
import type { MarketplaceClient } from "./types";

export function loadPrivatePreferences(client: MarketplaceClient, accountId: string) {
  return readAccountPreferences(client, accountId);
}

export function updatePrivatePreferences(
  client: MarketplaceClient,
  accountId: string,
  preferences: AccountPreferences,
) {
  if (!isAccountPreferences(preferences)) throw new Error("Invalid account preferences");
  return saveAccountPreferences(client, accountId, preferences);
}
