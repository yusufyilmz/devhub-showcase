import { ZodError } from "zod";

import {
  ProfileAccessError,
  ProfileConflictError,
  ProfileUsernameError,
} from "@internal/lib/services/profile";

export async function readManagedBody(request: Request): Promise<unknown> {
  return parseManagedBody(await request.text());
}

export function parseManagedBody(text: string): unknown {
  if (typeof text !== "string") throw new SyntaxError("Invalid JSON");
  if (text.length > 250000) throw new Error("size");
  try {
    return JSON.parse(text);
  } catch {
    throw new SyntaxError("Invalid JSON");
  }
}
export function managedIssue(error: unknown) {
  if (error instanceof ProfileAccessError)
    return { error: "Administrator access required.", status: 403 };
  if (error instanceof ZodError)
    return {
      error: error.issues
        .slice(0, 5)
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("\n"),
      status: 400,
    };
  if (error instanceof SyntaxError) return { error: "Invalid JSON.", status: 400 };
  if (error instanceof ProfileConflictError || error instanceof ProfileUsernameError)
    return { error: error.message, status: 409 };
  if (error instanceof Error && error.message === "size")
    return { error: "The import is too large.", status: 413 };
  return {
    error: "Could not access managed portfolios. Check setup and try again.",
    status: 503,
  };
}

export function managedFailure(error: unknown) {
  const { status, ...result } = managedIssue(error);
  return Response.json(result, { status });
}
export const privateHeaders = { "Cache-Control": "private, no-store" };
