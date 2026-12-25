import { PageFooter } from "@mystudio/ui/footer";

import { studioFieldClass } from "@/components/studio-shell";
import { saveAccountLocaleAction } from "@/features/account/services/save-account-locale";
import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";
import { newSitePath } from "@/features/pageforge/routes";
import { getHomeAction } from "@/features/platform/home/get-home-links";
import { localizeAction } from "@/features/platform/home/localize-action";
import type { PageChrome } from "@/features/site/utils/page-chrome";
import { getInterfaceLocale } from "@/i18n/get-interface-locale";
import { platformLayoutLabels, studioLayoutLabels } from "@/i18n/layout-labels";
import { PageLanguage } from "@/i18n/PageLanguage";

/** Loads what the footer of this URL needs. Editors have none. */
export async function SiteFooter({ chrome }: { chrome: PageChrome }) {
  if (!chrome) return null;

  if (chrome.kind === "legal") {
    const { footerGroups, footerLabels, homeHref } = platformLayoutLabels(
      await getInterfaceLocale(chrome.path),
    );
    return (
      <PageFooter
        footerGroups={footerGroups}
        footerLabels={footerLabels}
        homeHref={homeHref}
        variant="platform"
      />
    );
  }

  if (chrome.kind === "home") {
    const { locale } = chrome;
    const action = localizeAction(await getHomeAction(), locale);
    const { footerGroups, footerLabels, homeHref } = platformLayoutLabels(locale, action);
    return (
      // Keep the footer controls clear of the floating assistant at its default dock.
      <div className="[--footer-control-inset:clamp(0px,760px-50vw,9rem)] max-md:pb-20">
        <PageFooter
          createHref={isPageForgeEnabled() ? newSitePath : undefined}
          footerGroups={footerGroups}
          footerLabels={footerLabels}
          homeHref={homeHref}
          language={
            <PageLanguage
              homePage
              locale={locale}
              saveLocaleAction={action.signedIn ? saveAccountLocaleAction : undefined}
            />
          }
          variant="platform"
        />
      </div>
    );
  }

  if (chrome.path.endsWith("/edit")) return null;
  const action = await getHomeAction();
  const locale = await getInterfaceLocale(chrome.path);
  const { footerGroups, footerLabels, homeHref } = studioLayoutLabels(locale, []);
  return (
    <div className={`contents ${studioFieldClass}`}>
      <PageFooter
        footerGroups={footerGroups}
        footerLabels={footerLabels}
        homeHref={homeHref}
        language={
          action.signedIn && (
            <PageLanguage locale={locale} saveLocaleAction={saveAccountLocaleAction} />
          )
        }
        variant="platform"
      />
    </div>
  );
}
