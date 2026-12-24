import { saveProfileSchema } from "@internal/types";
import type { SupabaseDbClient } from "@internal/types/supabase";
import { requireConfirmedUser } from "@mystudio/services/auth";

import { createClient } from "../../db/clients/server";
import { isPortfolioAdmin } from "../../repositories/managed-portfolios/index";
import {
  ProfileAccessError,
  ProfileConflictError,
  type ProfileRepository,
} from "../../repositories/profile/contract";
import {
  readOwnedProfileUsername,
  readProfileOwnership,
  SupabaseProfileRepository,
} from "../../repositories/profile/index";
import { readPublicProfile } from "./published-profile";
import { ensureUserProfile } from "./user-profile";
import { bindProfileWorkspace } from "./workspace-client";

export class ProfileService {
  readonly #repository: ProfileRepository;

  constructor(repository: ProfileRepository) {
    this.#repository = repository;
  }
  async requireOwner(userId: string | null | undefined) {
    if (!userId || !(await this.#repository.isOwner(userId))) throw new ProfileAccessError();
  }
  async save(userId: string | null | undefined, input: unknown) {
    await this.requireOwner(userId);
    const data = saveProfileSchema.parse(input);
    const saved = await this.#repository.save(
      data.profile,
      data.revision,
      data.isPublic,
      data.username,
    );
    if (!saved) throw new ProfileConflictError();
    return saved;
  }
}

export {
  ProfileAccessError,
  ProfileConflictError,
  ProfileNotFoundError,
  ProfileSetupError,
  ProfileUsernameError,
} from "../../repositories/profile/contract";
export {
  listPublishedPortfolioLinks,
  type PublishedProfileSurface,
  readPortfolioAccessStatus,
  readPublicProfile,
  readPublicProfileByUsername,
  readPublishedProfile,
  resolvePublishedUsername,
} from "./published-profile";

async function openProfileWorkspace(provision: boolean, providedClient?: SupabaseDbClient) {
  const client = providedClient ?? (await createClient());
  const user = await requireConfirmedUser(client, () => new ProfileAccessError());
  const repository = provision
    ? await ensureUserProfile(client, user)
    : new SupabaseProfileRepository(client);
  const service = new ProfileService(repository);
  await service.requireOwner(user.id);
  return bindProfileWorkspace({ readProfile: () => repository.read(), service, user }, client);
}

export function requireMainProfileWorkspace(providedClient?: SupabaseDbClient) {
  return openProfileWorkspace(false, providedClient);
}

export function requireUserProfileWorkspace(providedClient?: SupabaseDbClient) {
  return openProfileWorkspace(true, providedClient);
}

/** Resolve the current account's navigation without provisioning its editor. */
export async function readProfileNavigation() {
  const client = await createClient();
  const {
    data: { user },
    error,
  } = await client.auth.getUser();
  if (error || !user?.email_confirmed_at) return null;
  const profile = await readOwnedProfileUsername(client, user.id);
  return {
    isPortfolioAdmin: () => isPortfolioAdmin(client),
    username: profile.error ? undefined : (profile.data?.username ?? undefined),
  };
}

export async function hasOwnedProfile(username: string) {
  const client = await createClient();
  const {
    data: { user },
  } = await client.auth.getUser();
  if (!user?.email_confirmed_at) return false;
  const { data, error } = await readProfileOwnership(client, user.id, username);
  return !error && Boolean(data);
}

export async function readOwnedPortfolioTransferSource(surface: "draft" | "public") {
  const client = await createClient();
  const user = await requireConfirmedUser(client);
  const { data, error } = await client
    .from("portfolio_profiles")
    .select("id")
    .eq("owner_id", user.id)
    .maybeSingle();
  if (error || !data) return null;
  const snapshot =
    surface === "draft"
      ? await new SupabaseProfileRepository(client, data.id).read()
      : await readPublicProfile(data.id);
  return snapshot?.profile ?? null;
}
