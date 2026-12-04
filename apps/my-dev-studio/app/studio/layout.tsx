import type { Metadata } from "next";
import { headers } from "next/headers";

import { StudioShell } from "@shared/assistant/portfolio";
import { StudioCompanion } from "@shared/assistant/studio-companion";
import { StudioButton } from "@shared/ui/studio-button";
import { ThemeToggle } from "@shared/ui/theme";

import { getAccountMenu } from "@/services/home/get-account-menu";
import { getHomeAction } from "@/services/home/get-home-links";
import { isPageForgeEnabled } from "@/services/pageforge/builder-access";
import { sitesPath } from "@/services/pageforge/builder-paths";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Portfolio studio",
};
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = (await headers()).get("x-profile-path") ?? "";
  if (path === "/studio/chat" || /^\/studio\/sites\/[^/]+\/pages\/[^/]+\/preview$/.test(path))
    return children;
  const showCompanion =
    path === "/studio/billing" || path === "/studio/portfolios" || path.endsWith("/review");
  const action = await getHomeAction();
  return (
    <StudioShell
      contentId="admin-content"
      showFooter={!path.endsWith("/edit")}
      tools={
        <div className="admin-tools flex items-center gap-3">
          {action.signedIn && isPageForgeEnabled() && (
            <StudioButton href={sitesPath} variant="ghost">
              Sites
            </StudioButton>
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
