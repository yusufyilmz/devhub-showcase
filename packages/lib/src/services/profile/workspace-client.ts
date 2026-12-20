import type { PortfolioWorkspace } from "@internal/types";
import type { SupabaseDbClient } from "@internal/types/supabase";

import { ProfileAccessError } from "../../repositories/profile/contract";

const workspaceClients = new WeakMap<PortfolioWorkspace, SupabaseDbClient>();

/** Keeps the authorized client's lifetime tied to the workspace without exposing it to callers. */
export function bindProfileWorkspace<Workspace extends PortfolioWorkspace>(
  workspace: Workspace,
  client: SupabaseDbClient,
): Workspace {
  workspaceClients.set(workspace, client);
  return workspace;
}

export function getProfileWorkspaceClient(workspace: PortfolioWorkspace) {
  const client = workspaceClients.get(workspace);
  if (!client) throw new ProfileAccessError();
  return client;
}
