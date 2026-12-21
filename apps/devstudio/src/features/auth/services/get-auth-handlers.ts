import { ProfileAccessError } from "@internal/lib/services/profile";
import { allowPasswordSignIn } from "@internal/lib/services/rate-limits";
import type { Database } from "@internal/types/supabase";
import { createAuthHandlers } from "@mystudio/services/auth/handlers";
import { createClient as createServerClient } from "@mystudio/services/auth/server";

import { env } from "@/env";
import { requireWorkspace } from "@/features/auth/services/get-auth";
import { clientAddress } from "@/lib/client-address";

import { appConfig } from "../../../config";

export const authHandlers = createAuthHandlers({
  accessErrorCode: "not_owner",
  accessErrorMessage: "Confirm your account before opening your portfolio studio.",
  afterSignIn: requireWorkspace,
  allowPasswordSignIn: (request, email) =>
    allowPasswordSignIn(clientAddress(request.headers), email),
  callbackPath: appConfig.routes.authCallback,
  createClient: () => createServerClient<Database>(env),
  isAccessError: (error) => error instanceof ProfileAccessError,
  loginPath: appConfig.routes.login,
  setupErrorMessage: "Portfolio storage is not ready. Check the Supabase setup.",
  successPath: appConfig.routes.studio,
});
