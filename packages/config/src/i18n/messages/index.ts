import type { Locale } from "../locales";
import { en, type Messages } from "./en";
import { tr } from "./tr";

export type { Messages } from "./en";

const catalogs: Record<Locale, Messages> = { en, tr };

/** Typed catalog for a locale. Read messages as properties: `getMessages(locale).home.homeHeader.signIn`. */
export function getMessages(locale: Locale): Messages {
  return catalogs[locale];
}
