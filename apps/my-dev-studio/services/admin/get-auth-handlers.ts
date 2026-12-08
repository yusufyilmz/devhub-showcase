import { createAuthHandlers } from "@shared/auth/handlers";
import { createClient as createServerClient } from "@shared/auth/server";
import { ProfileAccessError } from "@shared/lib/services/profile";
import type { Database } from "@shared/types/supabase";

import { requireWorkspace } from "@/services/admin/get-auth";

export const authHandlers = createAuthHandlers({
  accessErrorCode: "not_owner",
  accessErrorMessage: "Confirm your account before opening your portfolio studio.",
  afterSignIn: requireWorkspace,
  callbackPath: "/auth/callback",
  createClient: createServerClient<Database>,
  isAccessError: (error) => error instanceof ProfileAccessError,
  loginPath: "/login",
  setupErrorMessage: "Portfolio storage is not ready. Check the Supabase setup.",
  successPath: "/studio",
});
