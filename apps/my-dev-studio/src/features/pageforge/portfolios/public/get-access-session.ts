import { cookies } from "next/headers";

import { createProtectedProfileReader } from "@internal/lib/services/portfolio-access";

import { env } from "@/env";

export function portfolioAccessConfiguration() {
  return {
    secret: env.SUPABASE_SERVICE_ROLE_KEY,
    url: env.NEXT_PUBLIC_SUPABASE_URL,
  };
}

export const readProtectedProfile = createProtectedProfileReader({
  accessConfiguration: portfolioAccessConfiguration,
  readCookie: async (name) => (await cookies()).get(name)?.value,
});
