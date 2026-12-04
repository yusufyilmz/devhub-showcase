import { cookies, headers } from "next/headers";
import { cache } from "react";

import { requireConfirmedUser } from "@shared/auth";
import { type Locale, localeCookieName, resolveLocale } from "@shared/i18n";
import { createServerClient } from "@shared/lib/supabase";

/** `/tr` is Turkish and `/` is English; other paths have no route choice. */
export function routeLocale(path: string): Locale | undefined {
  if (path === "/tr" || path.startsWith("/tr/")) return "tr";
  if (path === "/") return "en";
  return undefined;
}

const accountLocale = cache(async (): Promise<unknown> => {
  try {
    const client = await createServerClient();
    const user = await requireConfirmedUser(client, () => new Error("Sign in required")).catch(
      () => null,
    );
    if (!user) return undefined;
    const { data } = await client
      .from("studio_account_preferences")
      .select("value")
      .eq("user_id", user.id)
      .eq("key", "locale")
      .maybeSingle();
    return data?.value ?? undefined;
  } catch {
    // An unavailable preference store falls back to the cookie and browser language.
    return undefined;
  }
});

/** Interface locale for platform and workspace pages. Portfolios use their document language. */
export const getInterfaceLocale = cache(async (path: string): Promise<Locale> => {
  const route = routeLocale(path);
  const [account, cookie, acceptLanguage] = await Promise.all([
    route ? undefined : accountLocale(),
    cookies().then((jar) => jar.get(localeCookieName)?.value),
    headers().then((list) => list.get("accept-language")),
  ]);
  return resolveLocale({ acceptLanguage, account, cookie, route });
});
