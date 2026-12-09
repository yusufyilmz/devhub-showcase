import { headers } from "next/headers";

import { urls } from "@shared/config";

import { getInterfaceLocale } from "@/services/i18n/get-interface-locale";
import { customDomainsEnabled, isHostedPageForgeHost } from "@/services/pageforge/domain-routing";
import { PublicPageUnavailable } from "@/views/not-found/PublicPageUnavailable";

export default async function NotFound() {
  const request = await headers();
  const locale = await getInterfaceLocale(request.get("x-profile-path") ?? "/404");
  const hostname = URL.parse(`http://${request.get("host") ?? ""}`)?.hostname.replace(/\.$/, "");
  const platformOrigin =
    hostname && customDomainsEnabled() && !isHostedPageForgeHost(hostname)
      ? urls.studio.siteUrl()
      : undefined;
  return <PublicPageUnavailable locale={locale} platformOrigin={platformOrigin} />;
}
