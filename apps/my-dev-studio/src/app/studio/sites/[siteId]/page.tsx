import { notFound } from "next/navigation";

import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { SiteImages } from "@internal/pageforge/site-builder";
import { pageForgeIdSchema } from "@internal/types";

import { requirePageForgeBuilder } from "@/features/pageforge/access/builder-access";
import { customDomainsEnabled } from "@/features/pageforge/publishing/domain-routing";
import { SiteBuilder } from "@/features/pageforge/site-builder/SitesView";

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
  const drafts = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await params).siteId);
  if (!scope.success) notFound();
  const id = scope.data;
  const [site, pages, archived, usage, { error, handle, media }] = await Promise.all([
    drafts.readSite(id),
    drafts.listPages(id),
    drafts.listPages(id, true),
    drafts.usage(id),
    searchParams,
  ]);
  if (!site) notFound();
  const assets = await (await getPageForgeReleases()).listAssets(id);
  return (
    <SiteBuilder
      addTemplate={addStarterPage.bind(null, id)}
      archived={archived}
      claimHandle={claimSiteHandle.bind(null, id)}
      customDomains={customDomainsEnabled()}
      error={error}
      handleSaved={handle === "saved"}
      images={
        <SiteImages
          assets={assets}
          assetsUrl={`/api/studio/sites/${id}/assets`}
          result={media}
          setApproval={changeImageApproval.bind(null, id)}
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
