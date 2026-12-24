import { createAccountPreferenceSession } from "@mystudio/services/storage";

/** The signed-in account's companion settings for this page. */
export const accountPreferenceSession = createAccountPreferenceSession(
  "studio-account-preferences",
);
