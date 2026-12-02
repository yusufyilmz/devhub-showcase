import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { getPageForgeReleaseRepository } from "@/services/pageforge/get-draft-repository";
import { SiteImages } from "@/views/pageforge/site-images";
import { SiteSettingsView } from "@/views/pageforge/sites-view";

import { addStarterPage, changeImageApproval, manageSitePage, saveSiteSettings } from "../actions";

export default async function SitePage({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ error?: string; media?: string }>;
}) {
  const repository = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await params).siteId);
  if (!scope.success) notFound();
  const id = scope.data;
  const [site, pages, { error, media }] = await Promise.all([
    repository.readSite(id),
    repository.listPages(id),
    searchParams,
  ]);
  if (!site) notFound();
  const assets = await (await getPageForgeReleaseRepository()).listAssets(id);
  return (
    <SiteSettingsView
      addTemplate={addStarterPage.bind(null, id)}
      error={error}
      images={
        <SiteImages
          assets={assets}
          result={media}
          setApproval={changeImageApproval.bind(null, id)}
          siteId={id}
        />
      }
      manage={manageSitePage.bind(null, id)}
      pages={pages}
      save={saveSiteSettings.bind(null, id)}
      site={site}
    />
  );
}
