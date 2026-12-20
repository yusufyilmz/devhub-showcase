import type { SupabaseClient } from "@supabase/supabase-js";

import { updateWorkspaceSchema, validateWorkspace } from "@internal/types";

import { database } from "../../db/client";
import { loadV1Workspace } from "../../db/migrations/load-v1-workspace";
import { WorkspaceRepository } from "../../repositories/workspace/index";
import { starterWorkspace } from "./defaults";

export class InvalidWorkspaceError extends Error {}

export function createFitnessWorkspaceService({
  client,
  userId,
}: {
  client: SupabaseClient;
  userId: string;
}) {
  const repository = new WorkspaceRepository(
    database(),
    async (id) => (await loadV1Workspace(client, id)) ?? starterWorkspace(),
  );
  return {
    load: () => repository.load(userId),
    save(input: unknown) {
      const parsed = updateWorkspaceSchema.safeParse(input);
      if (!parsed.success) throw new InvalidWorkspaceError("Invalid task workspace data.");
      try {
        validateWorkspace(parsed.data.state);
      } catch (error) {
        throw new InvalidWorkspaceError((error as Error).message);
      }
      return repository.save(userId, parsed.data.state, parsed.data.revision);
    },
  };
}

export { RevisionConflictError, type WorkspaceSnapshot } from "../../repositories/workspace/index";
export {
  OwnerAccessRequiredError,
  type SharedWorkspaceReader,
  WorkspaceAccessService,
  WorkspaceNotPublishedError,
} from "./access";
