import { HomeChatLauncher, PublicChat } from "@internal/assistant/chat/ui";
import { StudioCompanion } from "@internal/assistant/companion/ui";
import type { Locale } from "@internal/config/i18n";

import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";
import { newSitePath } from "@/features/pageforge/routes";
import { getHomeAction } from "@/features/platform/home/get-home-links";
import { HomePage } from "@/features/platform/home/HomePage";
import { localizeAction } from "@/features/platform/home/localize-action";

/** The English homepage at `/` and the Turkish homepage at `/tr` share this route body. */
export async function renderHome(locale: Locale, preview = false) {
  if (preview) return <PublicChat locale={locale} />;
  const action = localizeAction(await getHomeAction(), locale);
  // The new-site route sends signed-out visitors through sign-in and back.
  const createHref = isPageForgeEnabled() ? newSitePath : undefined;
  return (
    <>
      <HomePage
        action={action}
        chatLauncher={<HomeChatLauncher locale={locale} signedIn={action.signedIn} />}
        createHref={createHref}
        locale={locale}
      />
      <StudioCompanion
        locale={locale}
        origin={locale === "tr" ? "/tr" : "/"}
        signedIn={action.signedIn}
      />
    </>
  );
}
