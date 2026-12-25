import { getMessages, type Locale } from "@internal/config/i18n";
import type { PageAction } from "@internal/types";

/** Services return English labels; the homepage swaps in the catalog label for the locale. */
export function localizeAction(action: PageAction, locale: Locale): PageAction {
  const { homeHeroSection } = getMessages(locale).home;
  return {
    ...action,
    label: action.signedIn ? homeHeroSection.openStudio : homeHeroSection.createWebsite,
  };
}
