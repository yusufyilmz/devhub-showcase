export const locales = ["en", "tr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  tr: "Türkçe",
};

// Intl tags used by the formatting helpers.
export const intlLocales: Record<Locale, string> = {
  en: "en-US",
  tr: "tr-TR",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/** Reads the first supported primary language from an Accept-Language header, by quality. */
export function localeFromAcceptLanguage(header: string | null | undefined): Locale | undefined {
  if (!header) return undefined;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag = "", ...params] = part.trim().split(";");
      const quality = params.map((param) => param.trim()).find((param) => param.startsWith("q="));
      return {
        primary: tag.trim().toLowerCase().split("-")[0] ?? "",
        quality: quality === undefined ? 1 : Number(quality.slice(2)) || 0,
      };
    })
    .filter((entry) => entry.quality > 0)
    .sort((a, b) => b.quality - a.quality);
  return ranked.find((entry) => isLocale(entry.primary))?.primary as Locale | undefined;
}

export type LocaleSources = {
  /** Set by the homepage route: `/tr` is Turkish and `/` is English. */
  route?: Locale;
  /** Signed-in account preference. */
  account?: unknown;
  /** Cookie written by the language switcher. */
  cookie?: unknown;
  /** Accept-Language request header. */
  acceptLanguage?: string | null;
};

/** Precedence: route, account preference, cookie, Accept-Language, then English. Invalid values fall through. */
export function resolveLocale(sources: LocaleSources): Locale {
  if (sources.route && isLocale(sources.route)) return sources.route;
  if (isLocale(sources.account)) return sources.account;
  if (isLocale(sources.cookie)) return sources.cookie;
  return localeFromAcceptLanguage(sources.acceptLanguage) ?? defaultLocale;
}

/** Cookie written by the language switcher and read when no route or account choice applies. */
export const localeCookieName = "mydevstudio-locale";
