import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@internal/types";

import { requirePageForgeBuilder } from "@/features/pageforge/access/builder-access";
import { SiteLanguages } from "@/features/pageforge/site-builder/SiteLanguages";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";

import { saveSiteTranslations } from "../../actions";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) notFound();
  const drafts = await requirePageForgeBuilder();
  const [site, pages, { error, saved }] = await Promise.all([
    drafts.readSite(id.data),
    drafts.listPages(id.data),
    searchParams,
  ]);
  if (!site) notFound();
  return (
    <SiteLanguages
      action={saveSiteTranslations.bind(null, site.id)}
      error={error}
      locale={await getInterfaceLocale(`/studio/sites/${site.id}/languages`)}
      pages={pages}
      saved={saved}
      settings={site.settings}
      siteId={site.id}
    />
  );
}
