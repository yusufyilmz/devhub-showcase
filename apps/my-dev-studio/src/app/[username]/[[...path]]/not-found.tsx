import { headers } from "next/headers";

import { urls } from "@shared/config";

import { PublicPageUnavailable } from "@/components/not-found/PublicPageUnavailable";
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
  return <PublicPageUnavailable locale={locale} platformOrigin={platformOrigin} />;
}
