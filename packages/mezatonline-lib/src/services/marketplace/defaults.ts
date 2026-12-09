import type { AccountPreferences } from "../../repositories/account-preferences";
import type { StorePresentation } from "../../repositories/auction-stores";

export const defaultStorePresentation: StorePresentation = {
  accent: "indigo",
  layout: "classic",
};

export const defaultAccountPreferences: AccountPreferences = {
  appearance: "system",
  locale: "en",
  palette: "default",
  profile_visibility: "private",
};
