import { ZodError } from "zod";

import {
  managedPortfolioWorkspace,
  requirePortfolioAdmin,
  saveManaged,
} from "@internal/lib/services/managed-portfolios";
import {
  ProfileAccessError,
  ProfileConflictError,
  ProfileSetupError,
  ProfileUsernameError,
} from "@internal/lib/services/profile";
import { readPublicProfile } from "@internal/lib/services/published-profile";
import type { ProfileSnapshot } from "@internal/types";

import { requireWorkspace } from "@/features/auth/services/get-auth";

const maxProfileBytes = 250_000;

type ProfileFailure = { ok: false; error: string; status: number };

export type ProfileResult =
  | { ok: true; snapshot: ProfileSnapshot & { publishedSnapshot?: ProfileSnapshot | null } }
  | ProfileFailure;

/**
 * Saves the confirmed user's own profile, or a managed profile when `managedId` is given.
 * The owner comes from the verified session or the admin check, never from the input.
 */
export async function saveProfile(
  managedId: string | undefined,
  input: unknown,
): Promise<ProfileResult> {
  if (JSON.stringify(input)?.length > maxProfileBytes)
    return { error: "The profile is too large.", ok: false, status: 413 };
  try {
    if (managedId) {
      await requirePortfolioAdmin();
      return { ok: true, snapshot: await saveManaged(managedId, input) };
    }
    const { user, service } = await requireWorkspace();
    return { ok: true, snapshot: await service.save(user.id, input) };
  } catch (error) {
    return managedId ? managedFailure(error) : ownFailure(error);
  }
}

/** Reads the saved draft plus the last published snapshot, for the AI profile panel. */
export async function readProfileKnowledge(managedId?: string): Promise<ProfileResult> {
  try {
    if (managedId) {
      const { readProfile } = await managedPortfolioWorkspace(managedId);
      const snapshot = await readProfile();
      if (!snapshot) return { error: "Portfolio not found.", ok: false, status: 404 };
      return { ok: true, snapshot: await withPublished(snapshot) };
    }
    const { readProfile } = await requireWorkspace();
    const snapshot = await readProfile();
    if (!snapshot) throw new ProfileSetupError();
    return { ok: true, snapshot: await withPublished(snapshot) };
  } catch (error) {
    return managedId ? managedFailure(error) : ownFailure(error);
  }
}

async function withPublished(snapshot: ProfileSnapshot) {
  const publishedSnapshot = snapshot.id ? await readPublicProfile(snapshot.id) : undefined;
  return { ...snapshot, publishedSnapshot };
}

function ownFailure(error: unknown): ProfileFailure {
  if (error instanceof ZodError)
    return {
      error: error.issues
        .slice(0, 6)
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("\n"),
      ok: false,
      status: 400,
    };
  if (error instanceof ProfileAccessError) return { error: error.message, ok: false, status: 403 };
  if (error instanceof ProfileConflictError || error instanceof ProfileUsernameError)
    return { error: error.message, ok: false, status: 409 };
  return {
    error: "Could not access profile storage. Check setup or try again.",
    ok: false,
    status: 503,
  };
}

function managedFailure(error: unknown): ProfileFailure {
  if (error instanceof ProfileAccessError)
    return { error: "Administrator access required.", ok: false, status: 403 };
  if (error instanceof ZodError)
    return {
      error: error.issues
        .slice(0, 5)
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("\n"),
      ok: false,
      status: 400,
    };
  if (error instanceof ProfileConflictError || error instanceof ProfileUsernameError)
    return { error: error.message, ok: false, status: 409 };
  return {
    error: "Could not access managed portfolios. Check setup and try again.",
    ok: false,
    status: 503,
  };
}

/** Id and visibility only, for the billing status panel. Never loads the published snapshot. */
export async function readProfileStatus(): Promise<
  | { ok: true; profile: { id: string; isPublic: boolean } }
  | { ok: false; error: string; status: number }
> {
  try {
    const { readProfile } = await requireWorkspace();
    const snapshot = await readProfile();
    if (!snapshot?.id) throw new ProfileSetupError();
    return { ok: true, profile: { id: snapshot.id, isPublic: snapshot.isPublic ?? false } };
  } catch (error) {
    return ownFailure(error);
  }
}
