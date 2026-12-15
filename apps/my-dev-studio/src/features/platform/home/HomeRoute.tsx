import { getMessages, type Locale } from "@shared/i18n";
import type { PageAction } from "@shared/types";
import { HomeChatLauncher } from "@shared/ui_old/chat";
import { StudioCompanion } from "@shared/ui_old/chat/studio-companion";

import { getAccountMenu } from "@/components/account-menu/GetAccountMenu";
import { saveAccountLocaleAction } from "@/features/account/locale/save-account-locale";
import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";
import { newSitePath } from "@/features/pageforge/routes";
import { getHomeAction } from "@/features/platform/home/get-home-links";
import { HomePage } from "@/features/platform/home/HomePage";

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
