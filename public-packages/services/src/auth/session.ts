import { cache } from "react";

import type { AuthClient } from "./access.ts";
import { type SupabasePublicEnv, supabaseConfigured } from "./config.ts";
import { createClient } from "./server.ts";

/** Read verified, confirmed sessions */
export async function readConfirmedSession<Client extends AuthClient>(client: Client | null) {
  if (!client) return null;
  const { data, error } = await client.auth.getUser();
  if (error || !data.user?.email_confirmed_at) return null;
  return { client, email: data.user.email ?? "", userId: data.user.id };
}

export const readVerifiedSession = cache(async (env: SupabasePublicEnv) => {
  if (!supabaseConfigured(env)) return null;
  return readConfirmedSession(await createClient(env));
});
