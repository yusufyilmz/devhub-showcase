import type { Json } from "@internal/types/supabase";
import { requireConfirmedUser } from "@mystudio/services/auth";

import { createClient } from "../../db/clients/server";

async function accountSession() {
  const client = await createClient();
  const user = await requireConfirmedUser(client).catch(() => null);
  return { client, user };
}

export async function readAccountPreferenceRows() {
  const { client, user } = await accountSession();
  if (!user) return null;
  const { data, error } = await client
    .from("studio_account_preferences")
    .select("key,value")
    .eq("user_id", user.id);
  if (error) throw new Error("Could not load preferences.");
  return { accountId: user.id, entries: data };
}

/** Read and write account preferences and locale */
export async function readAccountLocale() {
  const { client, user } = await accountSession();
  if (!user) return undefined;
  const { data } = await client
    .from("studio_account_preferences")
    .select("value")
    .eq("user_id", user.id)
    .eq("key", "locale")
    .maybeSingle();
  return data?.value ?? undefined;
}

export async function writeAccountPreferences(
  entries: [key: string, value: Json][],
  expectedAccountId?: string,
) {
  const { client, user } = await accountSession();
  if (!user || (expectedAccountId !== undefined && expectedAccountId !== user.id)) return "signin";
  const { error } = await client
    .from("studio_account_preferences")
    .upsert(entries.map(([key, value]) => ({ key, user_id: user.id, value })));
  return error ? "save" : "saved";
}
