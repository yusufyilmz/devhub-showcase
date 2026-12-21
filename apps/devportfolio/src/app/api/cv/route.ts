import { ProfileAccessError } from "@internal/lib/services/profile";

import { cvResponse } from "../../../features/cv/services/get-response";
import { requireWorkspace } from "../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function failure(status: number, message: string) {
  return new Response(message, { headers: { "Cache-Control": "private, no-store" }, status });
}

export async function GET(request: Request) {
  try {
    const workspace = await requireWorkspace();
    const snapshot = await workspace.readProfile();
    const params = new URL(request.url).searchParams;
    if (!snapshot?.id || (params.has("profileId") && params.get("profileId") !== snapshot.id)) {
      return failure(404, "CV unavailable.");
    }
    if (params.has("revision") && params.get("revision") !== String(snapshot.revision)) {
      return failure(409, "Your saved CV has changed. Reload the editor and try again.");
    }
    return await cvResponse(snapshot, params.get("view") === "1" ? "inline" : "attachment");
  } catch (error) {
    return error instanceof ProfileAccessError
      ? failure(403, "Sign in again to open this CV.")
      : failure(503, "Could not render the saved CV. Please try again.");
  }
}
