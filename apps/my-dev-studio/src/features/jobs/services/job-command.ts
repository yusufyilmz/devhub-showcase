import { ZodError } from "zod";

import { ProfileAccessError } from "@internal/lib/services/profile";

import { requireWorkspace } from "@/features/auth/services/get-auth";

import { changeJobs, JobsError } from "./get-workspace";
import { needsJobRequestSignal } from "./request-signal";

export function jobCommandFailure(error: unknown) {
  if (error instanceof JobsError) return { error: error.message, status: error.status };
  if (error instanceof ProfileAccessError)
    return { error: "Sign in to use Job Hunter.", status: 403 };
  if (error instanceof ZodError || error instanceof SyntaxError) {
    const message = error instanceof ZodError ? error.issues[0]?.message : "Invalid request.";
    return { error: message ?? "Invalid request.", status: 400 };
  }
  return { error: "Job Hunter is unavailable. Try again.", status: 503 };
}

export async function submitJobCommand(
  readBody: () => Promise<string>,
  requestSignal?: AbortSignal,
) {
  try {
    const workspace = await requireWorkspace();
    const body = await readBody();
    if (typeof body !== "string") return { error: "Invalid request.", status: 400 };
    if (body.length > 20_000) return { error: "Request is too large.", status: 413 };
    const command: unknown = JSON.parse(body);
    const needsSignal = needsJobRequestSignal(command);
    if (requestSignal && !needsSignal) {
      return { error: "Use the Job Hunter page to submit this operation.", status: 400 };
    }
    if (!requestSignal && needsSignal) {
      return { error: "This operation requires a cancellable request.", status: 400 };
    }
    const timeout = AbortSignal.timeout(40_000);
    const signal = requestSignal ? AbortSignal.any([requestSignal, timeout]) : timeout;
    return await changeJobs(workspace, command, signal);
  } catch (error) {
    return jobCommandFailure(error);
  }
}
