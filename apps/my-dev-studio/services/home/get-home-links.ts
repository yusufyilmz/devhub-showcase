import { cache } from "react";

import { readProfileNavigation } from "@shared/lib/services/profile";
import { readPublicProfile } from "@shared/lib/services/published-profile";
import { cvPath, editCvPath, isPlaceholderUsername } from "@shared/types";
import type { PageAction } from "@shared/ui_old/home-section";

export type { PageAction };

type HomeAction = PageAction & { username?: string };
type HomeSession = { action: HomeAction; isPortfolioAdmin: (() => Promise<boolean>) | null };

const guest: HomeAction = {
  href: "/login",
  label: "Create your portfolio",
  signedIn: false,
};

/** Request-local navigation with a lazy administrator check. */
export const getHomeSession = cache(async (): Promise<HomeSession> => {
  try {
    const navigation = await readProfileNavigation();
    if (!navigation) return { action: guest, isPortfolioAdmin: null };
    return {
      action: {
        href: navigation.username ? editCvPath(navigation.username) : "/studio",
        label: "Open your studio",
        signedIn: true,
        username: navigation.username,
      },
      isPortfolioAdmin: navigation.isPortfolioAdmin,
    };
  } catch {
    return { action: guest, isPortfolioAdmin: null };
  }
});

/** Read the portable navigation action for client components. */
export const getHomeAction = cache(
  async (): Promise<HomeAction> => (await getHomeSession()).action,
);

export const getHomeExample = cache(async () => {
  try {
    const snapshot = await readPublicProfile("main");
    return snapshot?.username && !isPlaceholderUsername(snapshot.username)
      ? cvPath(snapshot.username)
      : null;
  } catch {
    return null;
  }
});
