"use server";

import { requireConfirmedUser } from "@shared/auth";
import { isLocale } from "@shared/i18n";
import { createServerClient } from "@shared/lib/supabase";

/** Saves the interface language for the signed-in account. Guests keep the cookie only. */
export async function saveAccountLocaleAction(locale: string) {
  if (!isLocale(locale)) return;
  const client = await createServerClient();
  const user = await requireConfirmedUser(client, () => new Error("Sign in required")).catch(
    () => null,
  );
  if (!user) return;
  await client
    .from("studio_account_preferences")
    .upsert([{ key: "locale", user_id: user.id, value: locale }]);
}
