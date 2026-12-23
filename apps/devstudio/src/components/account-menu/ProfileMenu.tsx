import type { PageAction } from "@internal/types";

import { trelloConfig } from "@/features/boards/services/get-config";
import { jobAlertConfig } from "@/features/jobs/services/get-config";
import { getHomeSession } from "@/features/platform/home/get-home-links";

import { ProfileMenuClient } from "./ProfileMenuClient";

export async function ProfileMenu({
  action,
  protectDraft = false,
}: {
  action?: PageAction & { username?: string };
  protectDraft?: boolean;
}) {
  // A guest action is enough to render no menu; avoid another identity lookup.
  if (action && !action.signedIn) return null;

  const home = await getHomeSession();
  const session = action ?? home.action;
  if (!session.signedIn || !home.action.signedIn) return null;

  const isAdmin = (await home.isPortfolioAdmin?.().catch(() => false)) ?? false;
  return (
    <ProfileMenuClient
      canAccessTrello={Boolean(isAdmin && trelloConfig())}
      canImportLinkedInAlerts={Boolean(jobAlertConfig())}
      canManagePortfolios={isAdmin}
      initials={session.username?.slice(0, 2).toUpperCase() ?? "U"}
      protectDraft={protectDraft}
      studioHref={session.href}
      username={session.username}
    />
  );
}
