import type { Locale } from "../locale";
import { en, type Messages } from "./en";
import { tr } from "./tr";

export type { Messages } from "./en";

export function getMessages(locale: Locale): Messages {
  return locale === "tr" ? tr : en;
}
