"use server";

import {
  type AccountPreferencesData,
  readAccountPreferences,
} from "../../lib/account/account-preferences-data";

/** Re-reads the signed-in account's preferences (on focus). Returns null for guests. */
export async function readAccountPreferencesAction(): Promise<AccountPreferencesData | null> {
  return readAccountPreferences();
}
