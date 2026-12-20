import { cache } from "react";

import {
  requireMainProfileWorkspace,
  requireUserProfileWorkspace,
} from "@internal/lib/services/profile";

export { sameOrigin } from "@mydevstudio/services/auth";

export const requireAdmin = requireMainProfileWorkspace;

/** Every confirmed user gets a separate CV workspace. Site moderation still uses requireAdmin. */
export const requireWorkspace = cache(requireUserProfileWorkspace);

/** Share the owner's profile snapshot between the root layout and the edit route. */
export const readWorkspaceSnapshot = cache(async () => {
  const { readProfile } = await requireWorkspace();
  return readProfile();
});
