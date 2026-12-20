import { requireConfirmedUser } from "@mydevstudio/services/auth";

import { createClient } from "../../db/clients/server";

export async function requirePageForgeSession() {
  const client = await createClient();
  const user = await requireConfirmedUser(client);
  return { client, user };
}
