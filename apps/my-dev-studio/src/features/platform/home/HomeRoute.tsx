import { HomeChatLauncher, PublicChat } from "@internal/assistant/chat/ui";
import { StudioCompanion } from "@internal/assistant/companion/ui";
import { getMessages, type Locale } from "@internal/config/i18n";
import type { PageAction } from "@internal/types";

import { getAccountMenu } from "@/components/account-menu/GetAccountMenu";
import { saveAccountLocaleAction } from "@/features/account/locale/save-account-locale";
import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";
import { newSitePath } from "@/features/pageforge/routes";
import { getHomeAction } from "@/features/platform/home/get-home-links";
import { HomePage } from "@/features/platform/home/HomePage";

/** The English homepage at `/` and the Turkish homepage at `/tr` share this route body. */
export async function renderHome(locale: Locale, preview = false) {
  if (preview) return <PublicChat locale={locale} />;
  const action = localizeAction(await getHomeAction(), locale);
  // The new-site route sends signed-out visitors through sign-in and back.
  const createHref = isPageForgeEnabled() ? newSitePath : undefined;
  return (
    <>
      <HomePage
        accountMenu={await getAccountMenu({ action })}
        action={action}
        chatLauncher={<HomeChatLauncher locale={locale} signedIn={action.signedIn} />}
        createHref={createHref}
        locale={locale}
        saveLocaleAction={action.signedIn ? saveAccountLocaleAction : undefined}
      />
      <StudioCompanion
        locale={locale}
        origin={locale === "tr" ? "/tr" : "/"}
        signedIn={action.signedIn}
      />
    </>
  );
}

/** Services return English labels; the homepage swaps in the catalog label for the locale. */
function localizeAction(action: PageAction, locale: Locale): PageAction {
  const { homeHeroSection } = getMessages(locale).home;
  return {
    ...action,
    label: action.signedIn ? homeHeroSection.openStudio : homeHeroSection.createWebsite,
  };
}
