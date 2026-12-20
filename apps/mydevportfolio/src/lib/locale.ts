import { cookies, headers } from "next/headers";

import { resolveLocale } from "@internal/config/i18n";

export async function getLocale() {
  const [jar, request] = await Promise.all([cookies(), headers()]);
  return resolveLocale({
    acceptLanguage: request.get("accept-language"),
    cookie: jar.get("mvp-locale")?.value,
  });
}
