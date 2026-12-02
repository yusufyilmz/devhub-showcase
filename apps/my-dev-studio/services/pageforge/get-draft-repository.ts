import { requireConfirmedUser } from "@shared/auth";
import { PageForgeDraftRepository } from "@shared/lib/repositories/pageforge";
import { PageForgeReleaseRepository } from "@shared/lib/repositories/pageforge-releases";
import { createServerClient } from "@shared/lib/supabase";

export async function getPageForgeDraftRepository() {
  const client = await createServerClient();
  const user = await requireConfirmedUser(client);
  return new PageForgeDraftRepository(client, user.id);
}

export async function getPageForgeReleaseRepository() {
  const client = await createServerClient();
  await requireConfirmedUser(client);
  return new PageForgeReleaseRepository(client);
}
