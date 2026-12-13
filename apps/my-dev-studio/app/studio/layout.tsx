import type { Metadata } from "next";
import { headers } from "next/headers";

import { getMessages } from "@shared/i18n";
import { getPageForgeDrafts } from "@shared/lib/services/pageforge-drafts";
import { pageForgeIdSchema } from "@shared/types";
import { StudioLayout } from "@shared/ui/studio-layout";
import { StudioCompanion } from "@shared/ui_old/chat/studio-companion";

import {
  saveAccountLocaleAction,
  saveStudioLocaleAction,
} from "@/services/account/save-account-locale";
import { getAccountMenu } from "@/services/home/get-account-menu";
import { getHomeAction } from "@/services/home/get-home-links";
import { getInterfaceLocale } from "@/services/i18n/get-interface-locale";
import { isPageForgeEnabled } from "@/services/pageforge/builder-access";
import { sitePath, sitesPath } from "@/services/pageforge/builder-paths";
import { PageLanguage } from "@/views/i18n/PageLanguage";
import { InterfaceLanguageForm } from "@/views/studio/interface-language-form";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Studio",
};
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = (await headers()).get("x-profile-path") ?? "";
  if (path === "/studio/chat" || /^\/studio\/sites\/[^/]+\/pages\/[^/]+\/preview$/.test(path))
    return children;
  const showCompanion =
    path === "/studio/billing" || path === "/studio/portfolios" || path.endsWith("/review");
  const action = await getHomeAction();
  const locale = await getInterfaceLocale(path);
  const labels = getMessages(locale).studio.shell;
  const canBuild = action.signedIn && isPageForgeEnabled();
  const id = pageForgeIdSchema.safeParse(path.split("/")[3]);
  const activeSite =
    canBuild && id.success && path.startsWith(`${sitesPath}/`)
      ? await getPageForgeDrafts()
          .then((drafts) => drafts.readSite(id.data))
          .catch(() => null)
      : null;
  const editor = path.endsWith("/edit");
  const links = canBuild ? [{ href: sitesPath, label: labels.sites }] : [];
  if (activeSite) links.push({ href: sitePath(activeSite.id), label: activeSite.settings.title });
  return (
    <StudioLayout
      footerLanguage={
        action.signedIn && (
          <PageLanguage locale={locale} saveLocaleAction={saveAccountLocaleAction} />
        )
      }
      links={links}
      locale={locale}
      showFooter={!editor}
      tools={
        <>
          {action.signedIn && (
            <InterfaceLanguageForm action={saveStudioLocaleAction} compact locale={locale} />
          )}
          {await getAccountMenu({ action, protectDraft: editor })}
        </>
      }
    >
      {children}
      {showCompanion && <StudioCompanion signedIn={action.signedIn} />}
    </StudioLayout>
  );
}
