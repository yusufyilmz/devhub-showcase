import { getMessages, type Locale } from "@shared/i18n";
import { HomeChatLauncher } from "@shared/ui_old/chat";
import { StudioCompanion } from "@shared/ui_old/chat/studio-companion";
import type { PageAction } from "@shared/ui_old/home-section";

import { saveAccountLocaleAction } from "@/services/account/save-account-locale";
import { getAccountMenu } from "@/services/home/get-account-menu";
import { getHomeAction } from "@/services/home/get-home-links";
import { isPageForgeEnabled } from "@/services/pageforge/builder-access";
import { newSitePath } from "@/services/pageforge/builder-paths";
import { HomePage } from "@/views/home/HomePage";

/** The English homepage at `/` and the Turkish homepage at `/tr` share this route body. */
export async function renderHome(locale: Locale) {
  const action = localizeAction(await getHomeAction(), locale);
  // The new-site route sends signed-out visitors through sign-in and back.
  const createHref = isPageForgeEnabled() ? newSitePath : undefined;
  return (
    <>
      <HomePage
        accountMenu={await getAccountMenu({ action })}
        action={action}
        chatLauncher={<HomeChatLauncher locale={locale} />}
        createHref={createHref}
        locale={locale}
        saveLocaleAction={action.signedIn ? saveAccountLocaleAction : undefined}
      />
      <StudioCompanion autoTips={false} defaultSide="right" signedIn={action.signedIn} />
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
