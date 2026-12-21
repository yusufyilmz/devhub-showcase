import { requireConfirmedUser } from "@mydevstudio/services/auth";
import { createClient } from "@mydevstudio/services/auth/server";

import { env } from "@/env";

export async function fitnessOwner(request: Request) {
  const client = await createClient(env);
  const user = await requireConfirmedUser(client).catch(() => null);
  return user && user.id === request.headers.get("x-fitness-account") ? { client, user } : null;
}
