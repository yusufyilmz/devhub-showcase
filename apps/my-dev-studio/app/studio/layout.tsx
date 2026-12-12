import type { Metadata } from "next";
import { headers } from "next/headers";

import { getMessages } from "@shared/i18n";
import { getPageForgeDrafts } from "@shared/lib/services/pageforge-drafts";
import { pageForgeIdSchema } from "@shared/types";
import { Button } from "@shared/ui/button";
import { StudioCompanion } from "@shared/ui_old/chat/studio-companion";
import { StudioShell } from "@shared/ui_old/portfolio";
import { ThemeToggle } from "@shared/ui_old/theme";

import { saveStudioLocaleAction } from "@/services/account/save-account-locale";
import { getAccountMenu } from "@/services/home/get-account-menu";
import { getHomeAction } from "@/services/home/get-home-links";
import { getInterfaceLocale } from "@/services/i18n/get-interface-locale";
import { isPageForgeEnabled } from "@/services/pageforge/builder-access";
import { sitePath, sitesPath } from "@/services/pageforge/builder-paths";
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
  const canBuild = action.signedIn && isPageForgeEnabled();
  const id = pageForgeIdSchema.safeParse(path.split("/")[3]);
  const activeSite =
    canBuild && id.success && path.startsWith(`${sitesPath}/`)
      ? await getPageForgeDrafts()
          .then((drafts) => drafts.readSite(id.data))
          .catch(() => null)
      : null;
  return (
    <StudioShell
      contentId="admin-content"
      locale={locale}
      tools={
        <div className="admin-tools flex flex-wrap items-center justify-end gap-2">
          {canBuild && (
            <Button href={sitesPath} presentation="expressive" variant="ghost">
              {getMessages(locale).studio.shell.sites}
            </Button>
          )}
          {action.signedIn && (
            <InterfaceLanguageForm action={saveStudioLocaleAction} compact locale={locale} />
          )}
          {activeSite && (
            <Button
              className="max-w-40 truncate"
              href={sitePath(activeSite.id)}
              presentation="expressive"
              variant="ghost"
            >
              {activeSite.settings.title}
            </Button>
          )}
          <ThemeToggle />
          {await getAccountMenu({ action, protectDraft: path.endsWith("/edit") })}
        </div>
      }
    >
      {children}
      {showCompanion && <StudioCompanion signedIn={action.signedIn} />}
    </StudioShell>
  );
}
