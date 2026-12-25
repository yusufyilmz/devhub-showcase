import { z } from "zod";

import type { PortfolioProfile } from "@internal/types";
import { saveProfileSchema } from "@internal/types";
import { requireConfirmedUser } from "@mystudio/services/auth";

import { createClient } from "../../db/clients/server";
import {
  createManaged,
  findManagedPortfolio,
  isPortfolioAdmin,
  type ManagedPortfolioAdmin,
} from "../../repositories/managed-portfolios/index";
import { ProfileAccessError, ProfileConflictError } from "../../repositories/profile/contract";
import { bindProfileWorkspace } from "../profile/workspace-client";

export const managedId = z.uuid();

async function openPortfolioAdmin(): Promise<ManagedPortfolioAdmin> {
  const client = await createClient();
  const user = await requireConfirmedUser(client, () => new ProfileAccessError());
  if (!(await isPortfolioAdmin(client))) throw new ProfileAccessError();
  return { client, user };
}

export async function requirePortfolioAdmin() {
  const { user } = await openPortfolioAdmin();
  return { user };
}

const managedPortfolioPageSize = 50;

export async function listManagedPortfolios(page: number) {
  const { client, user } = await openPortfolioAdmin();
  const offset = page * managedPortfolioPageSize;
  const { data, error } = await client
    .from("portfolio_profiles")
    .select("id, username, is_public, document")
    .eq("managed_by", user.id)
    .is("owner_id", null)
    .order("updated_at", { ascending: false })
    .range(offset, offset + managedPortfolioPageSize);
  if (error) return { ok: false as const };
  const portfolios = (data ?? []).slice(0, managedPortfolioPageSize).map((row) => {
    const profile = row.document as { name?: string; portfolioType?: string };
    return {
      id: row.id,
      isPublic: row.is_public,
      name: profile.name ?? row.username,
      portfolioType: profile.portfolioType ?? "engineer",
      username: row.username,
    };
  });
  return { hasNext: (data?.length ?? 0) > managedPortfolioPageSize, ok: true as const, portfolios };
}

async function openManagedPortfolio(id: string) {
  managedId.parse(id);
  return findManagedPortfolio(id, await openPortfolioAdmin());
}

export async function managedPortfolioWorkspace(id: string) {
  const { client, repository } = await openManagedPortfolio(id);
  return bindProfileWorkspace({ readProfile: () => repository.read() }, client);
}
export async function saveManaged(id: string, input: unknown) {
  const { repository } = await openManagedPortfolio(id);
  const data = saveProfileSchema.parse(input);
  const saved = await repository.save(data.profile, data.revision, data.isPublic, data.username);
  if (!saved) throw new ProfileConflictError();
  return saved;
}
/** Managed portfolio access, creation, transfer and saves */
export async function createManagedPortfolio(
  readInput: () => { username: string; profile: PortfolioProfile },
) {
  const admin = await openPortfolioAdmin();
  const { username, profile } = readInput();
  return createManaged(admin, username, profile);
}

export async function transferManagedPortfolio(
  id: string,
  readInput: () => { email: string; revision: number },
) {
  const admin = await openManagedPortfolio(id);
  const input = readInput();
  const { error } = await admin.client.rpc("transfer_managed_portfolio", {
    expected_revision: input.revision,
    profile_id: admin.repository.id,
    target_email: input.email,
  });
  if (error) {
    return {
      error: ["22023", "23505", "40001"].includes(error.code)
        ? error.message
        : "Could not transfer this portfolio.",
      status: 409,
    };
  }
  return { ok: true as const };
}
