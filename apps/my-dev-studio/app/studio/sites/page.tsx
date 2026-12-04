import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { SitesView } from "@/views/pageforge/sites-view";

import { createSite } from "./actions";

export default async function SitesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const repository = await requirePageForgeBuilder();
  const [sites, usage, { error }] = await Promise.all([
    repository.listSites(),
    repository.usage(),
    searchParams,
  ]);
  return <SitesView createSite={createSite} error={error} sites={sites} usage={usage} />;
}
