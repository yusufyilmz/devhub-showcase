import { cookies, headers } from "next/headers";
import { cache } from "react";

import { type Locale, localeCookieName, resolveLocale } from "@internal/config/i18n";
import { readAccountLocale } from "@internal/lib/services/account-preferences";

/** `/tr` is Turkish and `/` is English; other paths have no route choice. */
export function routeLocale(path: string): Locale | undefined {
  if (path === "/tr" || path.startsWith("/tr/")) return "tr";
  if (path === "/") return "en";
  return undefined;
}

const accountLocale = cache(async (): Promise<unknown> => {
  try {
    return await readAccountLocale();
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
