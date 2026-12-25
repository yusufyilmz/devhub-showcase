import { getMessages } from "@internal/config/i18n";
import { getPageForgeDrafts } from "@internal/lib/services/pageforge-drafts";
import { pageForgeIdSchema } from "@internal/types";

import { ProfileMenu } from "@/components/account-menu";
import { InterfaceLanguageForm } from "@/features/account/components/InterfaceLanguageForm";
import {
  saveAccountLocaleAction,
  saveStudioLocaleAction,
} from "@/features/account/services/save-account-locale";
import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";
import { sitePath, sitesPath } from "@/features/pageforge/routes";
import { getHomeAction } from "@/features/platform/home/get-home-links";
import { localizeAction } from "@/features/platform/home/localize-action";
import type { PageChrome } from "@/features/site/utils/page-chrome";
import { getInterfaceLocale } from "@/i18n/get-interface-locale";
import { PageLanguage } from "@/i18n/PageLanguage";

import { PlatformHeader } from "./PlatformHeader";
import { StudioHeader } from "./StudioHeader";

/** Loads what the header of this URL needs. */
export async function SiteHeader({ chrome }: { chrome: PageChrome }) {
  if (!chrome) return null;
  if (chrome.kind === "legal")
    return (
      <PlatformHeader
        hideAction={chrome.path === "/login"}
        locale={await getInterfaceLocale(chrome.path)}
      />
    );

  if (chrome.kind === "home") {
    const { locale } = chrome;
    const action = localizeAction(await getHomeAction(), locale);
    return (
      <PlatformHeader
        accountMenu={action.signedIn ? <ProfileMenu action={action} /> : null}
        homeAction={action}
        language={
          <PageLanguage
            compact
            homePage
            locale={locale}
            saveLocaleAction={action.signedIn ? saveAccountLocaleAction : undefined}
          />
        }
        locale={locale}
      />
    );
  }

  const { path } = chrome;
  const action = await getHomeAction();
  const locale = await getInterfaceLocale(path);
  const canBuild = action.signedIn && isPageForgeEnabled();
  const id = pageForgeIdSchema.safeParse(path.split("/")[3]);
  const activeSite =
    canBuild && id.success && path.startsWith(`${sitesPath}/`)
      ? await getPageForgeDrafts()
          .then((drafts) => drafts.readSite(id.data))
          .catch(() => null)
      : null;
  const links = canBuild
    ? [{ href: sitesPath, label: getMessages(locale).studio.shell.sites }]
    : [];
  if (activeSite) links.push({ href: sitePath(activeSite.id), label: activeSite.settings.title });
  return (
    <StudioHeader
      links={links}
      locale={locale}
      tools={
        <>
          {action.signedIn && (
            <InterfaceLanguageForm action={saveStudioLocaleAction} compact locale={locale} />
          )}
          <ProfileMenu action={action} protectDraft={path.endsWith("/edit")} />
        </>
      }
    />
  );
}
