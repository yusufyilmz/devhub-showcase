import { cache } from "react";

import type { AuthClient } from "..";
import { supabaseConfigured } from "../config";
import { createClient } from "../server";

export async function readConfirmedSession<Client extends AuthClient>(client: Client | null) {
  if (!client) return null;
  const { data, error } = await client.auth.getUser();
  if (error || !data.user?.email_confirmed_at) return null;
  return { client, email: data.user.email ?? "", userId: data.user.id };
}

export const readVerifiedSession = cache(async () => {
  if (!supabaseConfigured()) return null;
  return readConfirmedSession(await createClient());
});
