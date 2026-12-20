import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";
import { ProfileAccessError } from "@internal/lib/services/profile";
import { AuthAccessError } from "@mydevstudio/services/auth";

export function pageForgeAssistantFailure(error: unknown) {
  if (error instanceof AuthAccessError || error instanceof ProfileAccessError)
    return { error: "Sign in to use the PageForge assistant.", status: 403 };
  if (error instanceof PageForgePersistenceError) {
    if (error.code === "P0002")
      return { error: "The selected section is unavailable.", status: 404 };
    if (error.code === "40001")
      return {
        error: "The draft changed or the proposal expired. Review a new proposal.",
        status: 409,
      };
    if (error.code === "23505")
      return { error: "That handle or request is already in use.", status: 409 };
    if (error.code === "PFG01")
      return { error: "Your plan does not have capacity for this draft.", status: 409 };
    if (error.code === "PFG02")
      return { error: "Draft writes are temporarily paused.", status: 503 };
    if (error.code === "22023")
      return { error: "The proposal could not be applied to this draft.", status: 400 };
  }
  return {
    error:
      "The assistant could not produce a usable proposal. Check your Pro allowance or try again.",
    status: 503,
  };
}
