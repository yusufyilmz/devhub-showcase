import { HomeChatLauncher, PublicChat } from "@internal/assistant/chat/ui";
import { StudioCompanion } from "@internal/assistant/companion/ui";
import type { Locale } from "@internal/config/i18n";

import { localizeAction } from "@/actions/home/localize-action";
import { HomePage } from "@/components/platform/home/HomePage";
import { isPageForgeEnabled } from "@/lib/pageforge/access/builder-access";
import { newSitePath } from "@/lib/pageforge/routes";
import { getHomeAction } from "@/lib/platform/home/get-home-links";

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
