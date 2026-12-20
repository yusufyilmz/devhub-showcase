import { createServerClient } from "@supabase/ssr";

import { editCvPath, isPlaceholderUsername, usernameSchema } from "@internal/types";
import type { Database } from "@internal/types/supabase";
import { requireConfirmedUser } from "@mydevstudio/services/auth";

import { fixtureEnv } from "../fixture-env.mjs";

type Options = { enabled?: boolean; origin?: string };
type Cookie = { name: string; value: string };

// Read only the Studio fixture session. Managed portfolios and roles cannot select a destination.
async function primaryHandle(cookies: Cookie[]) {
  const client = createServerClient<Database>(
    fixtureEnv.NEXT_PUBLIC_SUPABASE_URL,
    fixtureEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { cookies: { getAll: () => cookies, setAll: () => {} } },
  );
  const user = await requireConfirmedUser(client);
  const { data, error } = await client
    .from("portfolio_profiles")
    .select("owner_id,managed_by,username")
    .eq("owner_id", user.id)
    .maybeSingle();
  if (error || !data || data.owner_id !== user.id || data.managed_by) return null;
  const handle = usernameSchema.safeParse(data.username);
  return handle.success && !isPlaceholderUsername(handle.data) ? handle.data : null;
}

// A fresh anonymous request to the approved entry must stop at this app's login.
// Do not forward the browser's headers, follow redirects, or probe a supplied URL.
async function available(start: string) {
  const response = await fetch(start, {
    credentials: "omit",
    redirect: "manual",
    signal: AbortSignal.timeout(3000),
  });
  const location = response.headers.get("location");
  return (
    response.status === 307 &&
    !!location &&
    new URL(location, start).href === `${fixtureEnv.MYDEVPORTFOLIO_ORIGIN}/login`
  );
}

export async function ownerHandoff(cookies: Cookie[], options: Options = {}) {
  const handle = await primaryHandle(cookies).catch(() => null);
  if (!handle) return null;
  const studio = fixtureEnv.MYDEVSTUDIO_ORIGIN + editCvPath(handle);
  if (options.enabled !== true || options.origin !== fixtureEnv.MYDEVPORTFOLIO_ORIGIN)
    return { studio };
  const portfolio = `${fixtureEnv.MYDEVPORTFOLIO_ORIGIN}/start`;
  return (await available(portfolio).catch(() => false)) ? { portfolio, studio } : { studio };
}
