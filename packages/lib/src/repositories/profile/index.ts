import type { PortfolioProfile } from "@internal/types";
import { validateProfile } from "@internal/types";
import type { Json, SupabaseDbClient } from "@internal/types/supabase";

import {
  type ProfileRepository,
  ProfileSetupError,
  type ProfileSnapshot,
  ProfileUsernameError,
} from "./contract";

type ProfileRow = {
  id: string;
  username: string;
  is_public: boolean;
  document: Json;
  revision: number;
  updated_at: string;
};
const snapshot = (row: ProfileRow): ProfileSnapshot => ({
  id: row.id,
  isPublic: row.is_public,
  profile: validateProfile(row.document),
  revision: row.revision,
  updatedAt: row.updated_at,
  username: row.username,
});
export class SupabaseProfileRepository implements ProfileRepository {
  constructor(
    private readonly client: SupabaseDbClient,
    readonly id = "main",
  ) {}
  async read() {
    const { data, error } = await this.client
      .from("portfolio_profiles")
      .select("id, username, is_public, document, revision, updated_at")
      .eq("id", this.id)
      .maybeSingle();
    if (error) throw new ProfileSetupError();
    return data ? snapshot(data) : null;
  }
  async isOwner(userId: string) {
    const { data, error } = await this.client
      .from("portfolio_profiles")
      .select("id")
      .eq("id", this.id)
      .eq("owner_id", userId)
      .maybeSingle();
    if (error) throw new ProfileSetupError();
    return Boolean(data);
  }
  async save(profile: PortfolioProfile, revision: number, _isPublic?: boolean, username?: string) {
    const { data, error } = await this.client
      .from("portfolio_profiles")
      .update({
        document: profile as unknown as NonNullable<Json>,
        ...(username === undefined ? {} : { username }),
        revision: revision + 1,
        updated_at: new Date().toISOString(),
      })
      .eq("id", this.id)
      .eq("revision", revision)
      .select("id, username, is_public, document, revision, updated_at")
      .maybeSingle();
    if (error?.code === "23505") throw new ProfileUsernameError();
    if (error) throw new Error("Could not save your profile. Please try again.");
    return data ? snapshot(data) : null;
  }
}

/** Read the verified account's editor destination without provisioning a profile. */
export function readOwnedProfileUsername(client: SupabaseDbClient, userId: string) {
  return client.from("portfolio_profiles").select("username").eq("owner_id", userId).maybeSingle();
}

/** Both the verified owner and the requested public username constrain the lookup. */
export function readProfileOwnership(client: SupabaseDbClient, userId: string, username: string) {
  return client
    .from("portfolio_profiles")
    .select("id")
    .eq("owner_id", userId)
    .eq("username", username)
    .maybeSingle();
}
