import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { customDomainsEnabled } from "@/services/pageforge/domain-routing";
import { getPageForgeReleaseRepository } from "@/services/pageforge/get-draft-repository";
import { SiteImages } from "@/views/pageforge/site-images";
import { SiteSettingsView } from "@/views/pageforge/sites-view";

import {
  addStarterPage,
  changeImageApproval,
  claimSiteHandle,
  manageSitePage,
  restoreDraftPage,
  saveSiteSettings,
} from "../actions";

export default async function SitePage({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ error?: string; handle?: string; media?: string }>;
}) {
  const repository = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await params).siteId);
  if (!scope.success) notFound();
  const id = scope.data;
  const [site, pages, archived, usage, { error, handle, media }] = await Promise.all([
    repository.readSite(id),
    repository.listPages(id),
    repository.listPages(id, true),
    repository.usage(id),
    searchParams,
  ]);
  if (!site) notFound();
  const assets = await (await getPageForgeReleaseRepository()).listAssets(id);
  return (
    <SiteSettingsView
      addTemplate={addStarterPage.bind(null, id)}
      archived={archived}
      claimHandle={claimSiteHandle.bind(null, id)}
      customDomains={customDomainsEnabled()}
      error={error}
      handleSaved={handle === "saved"}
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
      restore={restoreDraftPage.bind(null, id)}
      save={saveSiteSettings.bind(null, id)}
      site={site}
      usage={usage}
    />
  );
}
