import { notFound } from "next/navigation";

import { getPageForgeReleases } from "@internal/lib/services/pageforge-releases";
import { pageForgeIdSchema } from "@internal/types";

import { SiteLanguages } from "@/components/pageforge/site-builder/SiteLanguages";
import { getInterfaceLocale } from "@/lib/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/lib/pageforge/access/builder-access";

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
  await requirePageForgeBuilder();
  const releases = await getPageForgeReleases();
  const [review, { error, saved }] = await Promise.all([releases.review(id.data), searchParams]);
  if (!review) notFound();
  return (
    <SiteLanguages
      action={saveSiteTranslations.bind(null, id.data)}
      error={error}
      locale={await getInterfaceLocale(`/studio/sites/${id.data}/languages`)}
      pages={review.pages}
      publication={review}
      saved={saved}
      settings={review.settings}
      siteId={id.data}
    />
  );
}
