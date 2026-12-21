import { cookies, headers } from "next/headers";
import { cache } from "react";

import { ProfileAccessError, requireUserProfileWorkspace } from "@internal/lib/services/profile";
import { supabaseConfigured } from "@mydevstudio/services/auth/config";

import { env } from "../env";
import { authorHost } from "../utils/origins";
import { sessionClient } from "./session";

export { sameOrigin } from "../utils/origins";

export async function actionOriginAllowed() {
  const request = await headers();
  return authorHost(request) && request.get("origin") === env.MYDEVPORTFOLIO_ORIGIN;
}

export const createClient = cache(async () => {
  if (!supabaseConfigured(env)) throw new ProfileAccessError();
  const jar = await cookies();
  return sessionClient({
    getAll: () => jar.getAll(),
    setAll(changes) {
      try {
        for (const { name, value, options } of changes) jar.set(name, value, options);
      } catch {
        // Server Components read cookies only. The proxy persists refreshes.
      }
    },
  });
});

export const requireWorkspace = cache(async () => {
  if (!authorHost(await headers())) throw new ProfileAccessError();
  return requireUserProfileWorkspace(await createClient());
});

export const readWorkspaceSnapshot = cache(async () => (await requireWorkspace()).readProfile());
