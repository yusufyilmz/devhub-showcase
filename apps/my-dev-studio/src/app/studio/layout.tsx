import type { Metadata } from "next";
import { headers } from "next/headers";

import { getMessages } from "@internal/config/i18n";
import { getPageForgeDrafts } from "@internal/lib/services/pageforge-drafts";
import { pageForgeIdSchema } from "@internal/types";
import { StudioLayout } from "@mydevstudio/ui/studio-layout";

import { getAccountMenu } from "@/components/account-menu/GetAccountMenu";
import { PageLanguage } from "@/components/i18n/PageLanguage";
import { InterfaceLanguageForm } from "@/features/account/InterfaceLanguageForm";
import {
  saveAccountLocaleAction,
  saveStudioLocaleAction,
} from "@/features/account/locale/save-account-locale";
import { StudioRouteCompanion } from "@/features/assistant/StudioRouteCompanion";
import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";
import { sitePath, sitesPath } from "@/features/pageforge/routes";
import { getHomeAction } from "@/features/platform/home/get-home-links";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { studioLayoutLabels } from "@/lib/i18n/layout-labels";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Studio",
};
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = (await headers()).get("x-profile-path") ?? "";
  if (path === "/studio/chat" || /^\/studio\/sites\/[^/]+\/pages\/[^/]+\/preview$/.test(path))
    return children;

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
      {...studioLayoutLabels(locale, links)}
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
      {action.signedIn && !editor && <StudioRouteCompanion locale={locale} />}
    </StudioLayout>
  );
}
