import { ZodError } from "zod";

import type { PortfolioWorkspace } from "@shared/types";
import { validateProfile } from "@shared/types";

import { ProfileAccessError } from "./index";
import { getProfileWorkspaceClient } from "./workspace-client";

export type ProfileHistoryServiceDependencies = {
  workspace: (id?: string) => Promise<PortfolioWorkspace>;
};

export type ProfileHistoryListResult =
  | {
      ok: true;
      currentRevision: number;
      retention: { count: number; days: number };
      revisions: { revision: number; created_at: string }[];
    }
  | { ok: false; error: string };

export type ProfileHistoryReadResult =
  | {
      ok: true;
      createdAt: string;
      currentRevision: number;
      profile: ReturnType<typeof validateProfile>;
      revision: number;
    }
  | { ok: false; error: string };

const storageError = "Revision storage is unavailable. Your draft is unchanged.";

function failure(error: unknown, incompatible: string): { ok: false; error: string } {
  if (error instanceof ProfileAccessError)
    return { error: "Sign in to inspect your saved revisions.", ok: false };
  if (error instanceof ZodError) return { error: incompatible, ok: false };
  return { error: storageError, ok: false };
}

class ProfileHistoryService {
  constructor(private readonly dependencies: ProfileHistoryServiceDependencies) {}

  /** Lists the most recent revisions of the authorized profile; the owner filter comes from the workspace. */
  async listProfileHistory(id?: string): Promise<ProfileHistoryListResult> {
    try {
      const workspace = await this.dependencies.workspace(id);
      const client = getProfileWorkspaceClient(workspace);
      const snapshot = await workspace.readProfile();
      if (!snapshot?.id) return { error: "Profile unavailable.", ok: false };
      const result = await client
        .from("portfolio_profile_history")
        .select("revision,created_at")
        .eq("profile_id", snapshot.id)
        .order("revision", { ascending: false })
        .limit(20);
      if (result.error) throw new Error("storage");
      return {
        currentRevision: snapshot.revision,
        ok: true,
        retention: { count: 20, days: 90 },
        revisions: result.data ?? [],
      };
    } catch (error) {
      return failure(error, "This revision is incompatible with the current editor.");
    }
  }

  /** Reads one saved revision of the authorized profile; a malformed revision number is rejected first. */
  async readProfileRevision(requested: string, id?: string): Promise<ProfileHistoryReadResult> {
    try {
      const workspace = await this.dependencies.workspace(id);
      const client = getProfileWorkspaceClient(workspace);
      const snapshot = await workspace.readProfile();
      if (!snapshot?.id) return { error: "Profile unavailable.", ok: false };
      if (!/^\d+$/.test(requested) || !Number.isSafeInteger(Number(requested)))
        return { error: "Invalid revision.", ok: false };
      const result = await client
        .from("portfolio_profile_history")
        .select("revision,document,created_at")
        .eq("profile_id", snapshot.id)
        .eq("revision", Number(requested))
        .maybeSingle();
      if (result.error) throw new Error("storage");
      if (!result.data) return { error: "Revision missing or expired.", ok: false };
      return {
        createdAt: result.data.created_at,
        currentRevision: snapshot.revision,
        ok: true,
        profile: validateProfile(result.data.document),
        revision: result.data.revision,
      };
    } catch (error) {
      return failure(error, "This revision is incompatible with the current editor.");
    }
  }
}

export function createProfileHistory(dependencies: ProfileHistoryServiceDependencies) {
  const service = new ProfileHistoryService(dependencies);
  return {
    listProfileHistory: service.listProfileHistory.bind(service),
    readProfileRevision: service.readProfileRevision.bind(service),
  };
}
