import { z } from "zod";

import { readGoogleProfile } from "@internal/lib/services/google-profile";
import { ProfileAccessError } from "@internal/lib/services/profile";
import { googleProfileCategories } from "@mydevstudio/services/auth/providers";

import { requireWorkspace } from "@/features/auth/services/get-auth";
import { googleProfileClientId } from "@/features/pageforge/portfolios/google-import/get-google-profile";

const maxImportBytes = 12_000;
const inputSchema = z
  .object({
    categories: z
      .array(z.enum(googleProfileCategories))
      .min(1)
      .max(5)
      .refine((values) => new Set(values).size === values.length),
    token: z
      .string()
      .min(10)
      .max(4096)
      .regex(/^[A-Za-z0-9._~+/-]+=*$/),
  })
  .strict();

type GoogleFailure = { ok: false; error: string; status: number };

export type GoogleSetupResult =
  | { ok: true; clientId: string | null; enabled: boolean }
  | GoogleFailure;

export type GoogleImportResult =
  | { ok: true; review: Awaited<ReturnType<typeof readGoogleProfile>> }
  | GoogleFailure;

/** Tells the signed-in user whether the Google import is configured. */
export async function googleProfileSetup(): Promise<GoogleSetupResult> {
  try {
    await requireWorkspace();
    const clientId = googleProfileClientId();
    return { clientId, enabled: Boolean(clientId), ok: true };
  } catch (error) {
    return failure(error);
  }
}

/**
 * Reads the selected Google details for the signed-in user. The token is single-use input from
 * the browser's consent flow; it is never logged or returned.
 */
export async function importGoogleProfile(input: unknown): Promise<GoogleImportResult> {
  try {
    await requireWorkspace();
    if (!googleProfileClientId()) throw new Error("Unavailable");
    if (JSON.stringify(input)?.length > maxImportBytes) throw new RangeError("too large");
    const parsed = inputSchema.parse(input);
    const review = await readGoogleProfile(
      parsed.token,
      parsed.categories,
      AbortSignal.timeout(15000),
    );
    return { ok: true, review };
  } catch (error) {
    return failure(error);
  }
}

function failure(error: unknown): GoogleFailure {
  if (error instanceof ProfileAccessError)
    return {
      error: "Sign in to import your own Google profile.",
      ok: false,
      status: 403,
    };
  if (error instanceof RangeError)
    return { error: "Google import is too large.", ok: false, status: 413 };
  if (error instanceof z.ZodError)
    return {
      error: "Could not read those profile details. Review your choices and try again.",
      ok: false,
      status: 400,
    };
  return {
    error:
      "Google profile import is unavailable. Permission may be denied or expired, or the service may need setup. Your draft has not changed.",
    ok: false,
    status: 503,
  };
}
