import { requireConfirmedUser } from "@shared/auth";
import { createClient } from "@shared/auth/server";

export async function fitnessOwner(request: Request) {
  const client = await createClient();
  const user = await requireConfirmedUser(client).catch(() => null);
  return user && user.id === request.headers.get("x-fitness-account") ? { client, user } : null;
}
