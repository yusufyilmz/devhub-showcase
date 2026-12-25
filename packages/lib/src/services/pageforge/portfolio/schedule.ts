import { createClient } from "@supabase/supabase-js";
import { ZodError, z } from "zod";

import type { PortfolioWorkspace } from "@internal/types";
import type { Database, SupabaseDbClient } from "@internal/types/supabase";

import { ProfileAccessError } from "../../profile/index";
import { getProfileWorkspaceClient } from "../../profile/workspace-client";

export type ScheduleFailure = { ok: false; error: string; status: number };
export type ScheduleOutcome = { ok: true; result: unknown } | ScheduleFailure;

export type PublicationScheduleDependencies = {
  workspace: (id?: string) => Promise<PortfolioWorkspace>;
  schedulerConfigured: () => boolean;
};

export const schedulePublicationInputSchema = z
  .object({
    revision: z.number().int().min(1),
    runAt: z.iso.datetime({ offset: true }),
    timezone: z.string().min(1).max(100),
  })
  .strict();
/** Schedule, cancel, run and status operations */
export const cancelPublicationInputSchema = z.object({ scheduleId: z.uuid() }).strict();
export type SchedulePublicationInput = z.output<typeof schedulePublicationInputSchema>;
export type CancelPublicationInput = z.output<typeof cancelPublicationInputSchema>;

export function createPublicationSchedule({
  workspace,
  schedulerConfigured,
}: PublicationScheduleDependencies) {
  async function operation(
    method: string,
    body: string,
    client: SupabaseDbClient,
    profileId: string,
  ) {
    if (method === "GET") return client.rpc("portfolio_schedule_status", { profile_id: profileId });
    if (new TextEncoder().encode(body).length > 1024) throw new RangeError("Request too large.");
    if (method === "DELETE") {
      const input = cancelPublicationInputSchema.parse(JSON.parse(body));
      return client.rpc("cancel_portfolio_schedule", {
        profile_id: profileId,
        schedule_id: input.scheduleId,
      });
    }
    const input = schedulePublicationInputSchema.parse(JSON.parse(body));
    if (!schedulerConfigured()) throw new Error("Scheduler setup required");
    return client.rpc("schedule_portfolio_publication", {
      expected_revision: input.revision,
      profile_id: profileId,
      run_at: input.runAt,
      timezone: input.timezone,
    });
  }
  function databaseFailure(code: string): ScheduleFailure {
    if (code === "42501") return { error: "Schedule access denied.", ok: false, status: 403 };
    if (code === "40001")
      return { error: "Saved revision changed. Refresh and review again.", ok: false, status: 409 };
    if (code === "22023")
      return {
        error: "Choose a valid timezone and a time from one minute to one year ahead.",
        ok: false,
        status: 400,
      };
    return {
      error: "Schedule storage is unavailable. Refresh before retrying.",
      ok: false,
      status: 503,
    };
  }
  function failure(error: unknown): ScheduleFailure {
    if (error instanceof ProfileAccessError) return databaseFailure("42501");
    if (error instanceof RangeError) return { error: "Request too large.", ok: false, status: 413 };
    if (error instanceof ZodError || error instanceof SyntaxError)
      return { error: "Invalid schedule request.", ok: false, status: 400 };
    return {
      error:
        "Scheduler unavailable. Refresh before retrying; ask the administrator to verify scheduler setup.",
      ok: false,
      status: 503,
    };
  }
  /**
   * Runs one schedule operation for the workspace and returns a result object. Route handlers and
   * server actions both call this; neither can pick the profile id.
   */
  async function runSchedule(
    method: string,
    readBody: () => Promise<string>,
    id?: string,
  ): Promise<ScheduleOutcome> {
    try {
      const body = method === "GET" ? "" : await readBody();
      const selected = await workspace(id);
      const client = getProfileWorkspaceClient(selected);
      const snapshot = await selected.readProfile();
      if (!snapshot?.id) return { error: "Profile unavailable.", ok: false, status: 404 };
      const result = await operation(method, body, client, snapshot.id);
      if (result.error) return databaseFailure(result.error.code);
      return { ok: true, result: result.data };
    } catch (error) {
      return failure(error);
    }
  }
  return { runSchedule };
}

export async function executePortfolioSchedules(url: string, key: string) {
  const client = createClient<Database>(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await client.rpc("execute_portfolio_schedules");
  if (error) throw new Error("storage");
  return data;
}
