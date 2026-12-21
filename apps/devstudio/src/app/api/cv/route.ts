import { ProfileAccessError } from "@internal/lib/services/profile";

import { cvResponse } from "@/features/cv/services/get-response";

import { requireWorkspace } from "../../../features/auth/services/get-auth";

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export async function GET(_request: Request) {
  try {
    const { readProfile } = await requireWorkspace();
    const snapshot = await readProfile();
    if (!snapshot) throw new Error("Missing profile");
    return await cvResponse(snapshot);
  } catch (error) {
    return new Response(
      error instanceof ProfileAccessError
        ? "Sign in to download your saved CV."
        : "CV storage is temporarily unavailable.",
      {
        headers: { "Cache-Control": "private, no-store" },
        status: error instanceof ProfileAccessError ? 403 : 503,
      },
    );
  }
}
