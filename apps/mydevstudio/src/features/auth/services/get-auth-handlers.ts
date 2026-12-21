import { ProfileAccessError } from "@internal/lib/services/profile";
import { allowPasswordSignIn } from "@internal/lib/services/rate-limits";
import type { Database } from "@internal/types/supabase";
import { createAuthHandlers } from "@mydevstudio/services/auth/handlers";
import { createClient as createServerClient } from "@mydevstudio/services/auth/server";

import { env } from "@/env";
import { requireWorkspace } from "@/features/auth/services/get-auth";
import { clientAddress } from "@/lib/client-address";

export const authHandlers = createAuthHandlers({
  accessErrorCode: "not_owner",
  accessErrorMessage: "Confirm your account before opening your portfolio studio.",
  afterSignIn: requireWorkspace,
  allowPasswordSignIn: (request, email) =>
    allowPasswordSignIn(clientAddress(request.headers), email),
  callbackPath: "/auth/callback",
  createClient: () => createServerClient<Database>(env),
  isAccessError: (error) => error instanceof ProfileAccessError,
  loginPath: "/login",
  setupErrorMessage: "Portfolio storage is not ready. Check the Supabase setup.",
  successPath: "/studio",
});
