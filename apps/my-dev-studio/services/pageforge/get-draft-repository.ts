import { requireConfirmedUser } from "@shared/auth";
import { PageForgeDraftRepository } from "@shared/lib/repositories/pageforge";
import { PageForgeCollectionRepository } from "@shared/lib/repositories/pageforge-collections";
import { PageForgeDomainRepository } from "@shared/lib/repositories/pageforge-domains";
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

export async function getPageForgeCollectionRepository() {
  const client = await createServerClient();
  await requireConfirmedUser(client);
  return new PageForgeCollectionRepository(client);
}

export async function getPageForgeDomainRepository() {
  const client = await createServerClient();
  await requireConfirmedUser(client);
  return new PageForgeDomainRepository(client);
}
