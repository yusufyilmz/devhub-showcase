import { notFound } from "next/navigation";

import { CreatePageForm } from "@internal/pageforge/site-builder";
import { pageForgeIdSchema } from "@internal/types";

import { requirePageForgeBuilder } from "@/features/pageforge/access/builder-access";
import { newPagePath, sitePath } from "@/features/pageforge/routes";
import { getInterfaceLocale } from "@/i18n/get-interface-locale";

import { createPageFromTitle } from "../../../actions";

export default async function Page({ params }: { params: Promise<{ siteId: string }> }) {
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) notFound();
  const path = newPagePath(id.data);
  const drafts = await requirePageForgeBuilder(path);
  const [site, locale] = await Promise.all([drafts.readSite(id.data), getInterfaceLocale(path)]);
  if (!site) notFound();
  return (
    <CreatePageForm
      action={createPageFromTitle.bind(null, site.id)}
      back={sitePath(site.id)}
      locale={locale}
      requestId={crypto.randomUUID()}
      settings={site.settings}
      siteTitle={site.settings.title}
    />
  );
}
