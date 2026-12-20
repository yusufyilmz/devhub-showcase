import { headers } from "next/headers";

import { urls } from "@internal/config";
import { getMessages } from "@internal/config/i18n";
import { PublicPageUnavailable } from "@mydevstudio/ui/public-page-unavailable";

import {
  customDomainsEnabled,
  isHostedPageForgeHost,
} from "@/features/pageforge/publishing/domain-routing";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

export default async function NotFound() {
  const request = await headers();
  const locale = await getInterfaceLocale(request.get("x-profile-path") ?? "/404");
  const hostname = URL.parse(`http://${request.get("host") ?? ""}`)?.hostname.replace(/\.$/, "");
  const platformOrigin =
    hostname && customDomainsEnabled() && !isHostedPageForgeHost(hostname)
      ? urls.studio.siteUrl()
      : undefined;
  const home = locale === "tr" ? "/tr" : "/";
  return (
    <PublicPageUnavailable
      homeHref={platformOrigin ? new URL(home, platformOrigin).href : home}
      labels={getMessages(locale).pages.publicPageUnavailable}
      locale={locale}
      signInHref={platformOrigin ? new URL("/login", platformOrigin).href : "/login"}
    />
  );
}
