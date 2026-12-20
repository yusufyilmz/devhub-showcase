import type { Locale } from "./locales";
import { en, type Messages } from "./messages/en";
import { tr } from "./messages/tr";

export {
  type FormatValues,
  format,
  formatCurrency,
  formatDate,
  formatNumber,
  type PluralForms,
  placeholderNames,
  plural,
} from "./format";
export {
  defaultLocale,
  intlLocales,
  isLocale,
  type Locale,
  type LocaleSources,
  localeCookieName,
  localeFromAcceptLanguage,
  localeNames,
  locales,
  resolveLocale,
} from "./locales";
export type { Messages } from "./messages/en";

const catalogs: Record<Locale, Messages> = { en, tr };

/** Typed catalog for a locale. Read messages as properties: `getMessages(locale).home.homeHeader.signIn`. */
export function getMessages(locale: Locale): Messages {
  return catalogs[locale];
}
