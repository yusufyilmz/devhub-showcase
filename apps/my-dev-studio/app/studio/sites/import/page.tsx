import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { SiteImportView } from "@/views/pageforge/site-import";

import { applySiteImport, reviewSiteImport } from "./actions";

export default async function SiteImportPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requirePageForgeBuilder();
  const { error } = await searchParams;
  return <SiteImportView apply={applySiteImport} error={error} review={reviewSiteImport} />;
}
