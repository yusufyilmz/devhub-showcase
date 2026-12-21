import { cookies, headers } from "next/headers";

import { resolveLocale } from "@internal/config/i18n";

import { appConfig } from "../config";

export async function getLocale() {
  const [jar, request] = await Promise.all([cookies(), headers()]);
  return resolveLocale({
    acceptLanguage: request.get("accept-language"),
    cookie: jar.get(appConfig.cookies.locale.name)?.value,
  });
}
