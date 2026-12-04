import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { getInterfaceLocale } from "@/services/i18n/get-interface-locale";
import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { newPagePath, sitePath } from "@/services/pageforge/builder-paths";
import { CreatePageForm } from "@/views/pageforge/create-page-form";

import { createPageFromTitle } from "../../../actions";

export default async function Page({ params }: { params: Promise<{ siteId: string }> }) {
  const id = pageForgeIdSchema.safeParse((await params).siteId);
  if (!id.success) notFound();
  const path = newPagePath(id.data);
  const repository = await requirePageForgeBuilder(path);
  const [site, locale] = await Promise.all([
    repository.readSite(id.data),
    getInterfaceLocale(path),
  ]);
  if (!site) notFound();
  return (
    <CreatePageForm
      action={createPageFromTitle.bind(null, site.id)}
      back={sitePath(site.id)}
      locale={locale}
      requestId={crypto.randomUUID()}
      siteTitle={site.settings.title}
    />
  );
}
