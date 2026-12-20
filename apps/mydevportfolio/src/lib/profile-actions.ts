import { z } from "zod";

import {
  createPublicationHandlers,
  portfolioPublicationInputSchema,
} from "@internal/lib/services/portfolio-publication";
import {
  ProfileAccessError,
  ProfileConflictError,
  ProfileUsernameError,
} from "@internal/lib/services/profile";
import { createProfileHistory } from "@internal/lib/services/profile-history";
import {
  cancelPublicationInputSchema,
  createPublicationSchedule,
  schedulePublicationInputSchema,
} from "@internal/lib/services/publication-schedule";
import { isPlaceholderUsername, type ProfileSnapshot, usernameSchema } from "@internal/types";

import { actionOriginAllowed, requireWorkspace } from "@/lib/auth";
import { env, portfolioAccessConfiguration } from "@/lib/env";

// The ID only detects a tab left open across a session change. It never selects a profile.
async function owner(id?: string) {
  if (!(await actionOriginAllowed()) || !id) throw new ProfileAccessError();
  const workspace = await requireWorkspace();
  const snapshot = await workspace.readProfile();
  if (!snapshot || snapshot.id !== id) throw new ProfileAccessError();
  return { snapshot, workspace };
}

const draftInput = z.strictObject({
  id: z.string().min(1),
  profile: z.unknown(),
  revision: z.number().int().positive(),
  username: usernameSchema.refine((value) => !isPlaceholderUsername(value)),
});

type SaveFailureCode = "forbidden" | "stale" | "username" | "storage" | "invalid" | "oversized";
type SaveResult =
  | { ok: true; snapshot: ProfileSnapshot }
  | { ok: false; code: SaveFailureCode; status: number; error: string };

function failure(code: SaveFailureCode, status: number, error: string): SaveResult {
  return { code, error, ok: false, status };
}

export async function saveDraft(input: unknown): Promise<SaveResult> {
  try {
    if (new TextEncoder().encode(JSON.stringify(input)).length > 250_000)
      return failure("oversized", 413, "The profile is too large.");
    const { id, ...draft } = draftInput.parse(input);
    const { snapshot, workspace } = await owner(id);
    if (snapshot.revision !== draft.revision) throw new ProfileConflictError();
    // The shared profile service validates the full document and writes with a revision guard.
    const saved = await workspace.service.save(workspace.user.id, draft);
    return { ok: true, snapshot: saved };
  } catch (error) {
    if (error instanceof ProfileAccessError) return failure("forbidden", 403, error.message);
    if (error instanceof ProfileConflictError) return failure("stale", 409, error.message);
    if (error instanceof ProfileUsernameError) return failure("username", 409, error.message);
    if (error instanceof z.ZodError) {
      const fields = error.issues
        .slice(0, 5)
        .map((issue) => issue.path.join("."))
        .filter(Boolean);
      return failure(
        "invalid",
        400,
        fields.length ? `Check these fields: ${fields.join(", ")}.` : "Invalid draft.",
      );
    }
    return failure("storage", 503, "Unable to save. Keep this tab open and try again.");
  }
}

export async function workspace(id?: string) {
  return (await owner(id)).workspace;
}

export const history = createProfileHistory({ workspace });

async function publishableOwner(id?: string) {
  const { snapshot, workspace } = await owner(id);
  if (!snapshot.username || isPlaceholderUsername(snapshot.username))
    throw new ProfileAccessError();
  return { snapshot, workspace };
}

async function publishableWorkspace(id?: string) {
  return (await publishableOwner(id)).workspace;
}

export const { publicationStatus: loadPublication } = createPublicationHandlers({
  portfolioAccessConfiguration,
  workspace: publishableWorkspace,
});

export async function changePublication(id: string, input: unknown) {
  const parsed = portfolioPublicationInputSchema.safeParse(input);
  if (!parsed.success) return { error: "Invalid publication request.", ok: false as const };
  // Reject stale requests before password hashing as well as at the atomic database boundary.
  try {
    const { snapshot, workspace } = await publishableOwner(id);
    if (snapshot.revision !== parsed.data.revision)
      return { error: "Reload the saved revision before publishing.", ok: false as const };
    const result = await createPublicationHandlers({
      portfolioAccessConfiguration,
      workspace: async () => workspace,
    }).changePublication(parsed.data);
    if (result.ok && result.revision !== parsed.data.revision)
      return {
        error: "Could not verify publication. Refresh the status before trying again.",
        ok: false as const,
      };
    return result;
  } catch {
    return { error: "Unable to verify this portfolio. Reopen the editor.", ok: false as const };
  }
}

const { runSchedule } = createPublicationSchedule({
  schedulerConfigured: () => env.STUDIO_PUBLICATION_SCHEDULER_ENABLED,
  workspace: publishableWorkspace,
});

// The database RPC returns generic JSON. Keep malformed rows out of date formatting and cancellation.
const scheduleRows = z.array(
  z.object({
    error: z.string().nullable(),
    id: z.uuid(),
    revision: z.number().int().positive(),
    run_at: z.iso.datetime({ offset: true }),
    state: z.enum(["pending", "completed", "cancelled", "failed"]),
    timezone: z.string(),
    username: z.string(),
  }),
);

export async function loadSchedule(id: string) {
  const result = await runSchedule("GET", async () => "", id);
  if (!result.ok) return result;
  const rows = scheduleRows.safeParse(result.result);
  return rows.success
    ? { ok: true as const, result: rows.data }
    : { error: "Could not verify publication schedules.", ok: false as const, status: 503 };
}

const scheduleRequest = z.discriminatedUnion("kind", [
  schedulePublicationInputSchema.extend({ kind: z.literal("create") }),
  cancelPublicationInputSchema.extend({ kind: z.literal("cancel") }),
]);

export async function changeSchedule(id: string, input: unknown) {
  const parsed = scheduleRequest.safeParse(input);
  if (!parsed.success)
    return { error: "Invalid schedule request.", ok: false as const, status: 400 };
  const { kind, ...body } = parsed.data;
  return runSchedule(kind === "create" ? "POST" : "DELETE", async () => JSON.stringify(body), id);
}
