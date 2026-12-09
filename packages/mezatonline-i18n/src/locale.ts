export const locales = ["en", "tr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeCookie = "mezatonline_locale";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function negotiateLocale(acceptLanguage: string | null, cookie: string | undefined): Locale {
  if (cookie && isLocale(cookie)) return cookie;
  if (acceptLanguage?.toLowerCase().includes("tr")) return "tr";
  return defaultLocale;
}
