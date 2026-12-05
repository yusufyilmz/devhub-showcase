import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { getInterfaceLocale } from "@/services/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { SiteLanguages } from "@/views/pageforge/site-languages";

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
  const repository = await requirePageForgeBuilder();
  const [site, pages, { error, saved }] = await Promise.all([
    repository.readSite(id.data),
    repository.listPages(id.data),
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
