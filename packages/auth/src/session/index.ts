import { cache } from "react";

import { supabaseConfigured } from "../config";
import { createClient } from "../server";

export const readVerifiedSession = cache(async () => {
  if (!supabaseConfigured()) return null;
  const client = await createClient();
  const { data, error } = await client.auth.getUser();
  if (error || !data.user?.email_confirmed_at) return null;
  return { client, email: data.user.email ?? "", userId: data.user.id };
});
