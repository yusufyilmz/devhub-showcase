import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@shared/types";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { sitePath } from "@/services/pageforge/builder-paths";
import { SiteAppsView } from "@/views/pageforge/site-apps-view";

export default async function Page({ params }: { params: Promise<{ siteId: string }> }) {
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) notFound();
  const drafts = await requirePageForgeBuilder();
  const site = await drafts.readSite(id.data);
  if (!site) notFound();

  return <SiteAppsView back={sitePath(site.id)} siteTitle={site.settings.title} />;
}
