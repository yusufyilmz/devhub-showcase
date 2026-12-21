import { CvImportModel } from "@internal/assistant";
import {
  CV_PROCESS_TIMEOUT_MS,
  CvImportError,
  validateCvFile,
} from "@internal/lib/services/cv-file";
import { ProfileAccessError } from "@internal/lib/services/profile";
import { allowCvImport } from "@internal/lib/services/rate-limits";
import { requireConfirmedUser } from "@mydevstudio/services/auth";
import { createClient as createServerClient } from "@mydevstudio/services/auth/server";

import { env } from "../../../env";

type CvFailure = { ok: false; error: string; status: number };

export type CvStatusResult = { ok: true; enabled: boolean } | CvFailure;
export type CvExtractionResult = { ok: true; result: unknown } | CvFailure;

function configured() {
  return Boolean(env.OPENAI_API_KEY && env.REDIS_URL && env.REDIS_TOKEN);
}

async function identity() {
  return requireConfirmedUser(await createServerClient(env), () => new ProfileAccessError());
}

/** Whether CV import is available for the signed-in user. Never reveals configuration values. */
export async function cvImportStatus(): Promise<CvStatusResult> {
  try {
    await identity();
    return { enabled: configured(), ok: true };
  } catch {
    return { error: "Sign in to import a CV.", ok: false, status: 403 };
  }
}

/**
 * Extracts review data from one uploaded CV. Nothing is saved here; the owner reviews and applies
 * the result in the editor. The quota uses the verified identity, never a client-sent id.
 */
export async function extractCvImport(form: FormData): Promise<CvExtractionResult> {
  try {
    const user = await identity();
    if (!configured())
      throw new CvImportError(
        "CV import is not configured yet. You can still enter your details manually.",
        503,
      );
    const file = form.get("cv");
    if (!(file instanceof File) || form.getAll("cv").length !== 1)
      throw new CvImportError("Choose one CV file.", 400);
    const validated = await validateCvFile(file);
    if (!(await allowCvImport(user.id)))
      throw new CvImportError(
        "CV import limit reached. Please try later. You can make up to three attempts per hour.",
        429,
      );
    const result = await new CvImportModel().extract(
      validated,
      AbortSignal.timeout(CV_PROCESS_TIMEOUT_MS),
    );
    return { ok: true, result };
  } catch (error) {
    return failure(error);
  }
}

function failure(error: unknown): CvFailure {
  if (error instanceof ProfileAccessError)
    return { error: "Sign in to import a CV.", ok: false, status: 403 };
  if (error instanceof CvImportError)
    return { error: error.message, ok: false, status: error.status };
  return {
    error: "CV processing is unavailable. Try again later or enter your details manually.",
    ok: false,
    status: 503,
  };
}
