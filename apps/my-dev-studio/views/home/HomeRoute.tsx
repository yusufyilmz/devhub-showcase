import { HomeChatLauncher } from "@shared/assistant/chat/launcher";
import { StudioCompanion } from "@shared/assistant/studio-companion";
import { StudioPlanDetails } from "@shared/billing/components";
import { getMessages, type Locale } from "@shared/i18n";
import type { PageAction } from "@shared/ui/home-section";

import { getAccountMenu } from "@/services/home/get-account-menu";
import { getHomeAction, getHomeExample } from "@/services/home/get-home-links";
import { ExampleCarousel } from "@/views/examples/ExampleCarousel";
import { HomePage } from "@/views/home/HomePage";

/** The English homepage at `/` and the Turkish homepage at `/tr` share this route body. */
export async function renderHome(locale: Locale) {
  const [serviceAction, exampleHref] = await Promise.all([getHomeAction(), getHomeExample()]);
  const action = localizeAction(serviceAction, locale);
  return (
    <>
      <HomePage
        accountMenu={await getAccountMenu({ action })}
        action={action}
        chatLauncher={<HomeChatLauncher />}
        exampleHref={exampleHref}
        examples={<ExampleCarousel />}
        locale={locale}
        planDetails={<StudioPlanDetails />}
      />
      <StudioCompanion signedIn={action.signedIn} />
    </>
  );
}

/** Services return English labels; the homepage swaps in the catalog label for the locale. */
function localizeAction(action: PageAction, locale: Locale): PageAction {
  const { homeHeroSection } = getMessages(locale).home;
  return {
    ...action,
    label: action.signedIn ? homeHeroSection.openStudio : homeHeroSection.createPortfolio,
  };
}
