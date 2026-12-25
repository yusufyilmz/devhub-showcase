import { PageFooter } from "@mystudio/ui/footer";

import { saveAccountLocaleAction } from "@/actions/account/save-account-locale";
import { localizeAction } from "@/actions/home/localize-action";
import { PageLanguage } from "@/components/page-language/PageLanguage";
import { studioFieldClass } from "@/components/studio";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { platformLayoutLabels, studioLayoutLabels } from "@/lib/i18n/labels";
import { isPageForgeEnabled } from "@/lib/pageforge/access/builder-access";
import { newSitePath } from "@/lib/pageforge/routes";
import { getHomeAction } from "@/lib/platform/home/get-home-links";
import type { PageChrome } from "@/lib/site/page-chrome";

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
