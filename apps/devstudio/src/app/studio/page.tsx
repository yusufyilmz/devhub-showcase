import { redirect } from "next/navigation";

import { getHomeAction } from "@/features/platform/home/get-home-links";

import {
  isPageForgeEnabled,
  requirePageForgeBuilder,
} from "../../features/pageforge/access/builder-access";
import { StudioHome } from "../../features/studio/components/StudioHome";
import { getInterfaceLocale } from "../../i18n/get-interface-locale";

export default async function AdminPage() {
  const action = await getHomeAction();
  if (!action.signedIn) redirect("/login");
  const builderEnabled = isPageForgeEnabled();
  const sites = builderEnabled ? await (await requirePageForgeBuilder()).listSites() : [];
  return (
    <StudioHome
      builderEnabled={builderEnabled}
      locale={await getInterfaceLocale("/studio")}
      portfolioHref={action.href === "/studio" ? undefined : action.href}
      sites={sites}
    />
  );
}
