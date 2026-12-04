import { redirect } from "next/navigation";

import { getHomeAction } from "@/services/home/get-home-links";
import { getInterfaceLocale } from "@/services/i18n/get-interface-locale";
import { isPageForgeEnabled, requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { StudioHome } from "@/views/studio/studio-home";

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
