import { notFound } from "next/navigation";

import { pageForgeIdSchema } from "@shared/lib/schemas/pageforge";

import { requirePageForgeBuilder } from "@/services/pageforge/builder-access";
import { getPageForgeCollectionRepository } from "@/services/pageforge/get-draft-repository";
import { CollectionsView } from "@/views/pageforge/collections-view";

import { saveCollection, saveCollectionEntry } from "./actions";

export default async function CollectionsPage({
  params,
  searchParams,
}: {
  params: Promise<{ siteId: string }>;
  searchParams: Promise<{ collection?: string; entry?: string; result?: string }>;
}) {
  const builder = await requirePageForgeBuilder();
  const scope = pageForgeIdSchema.safeParse((await params).siteId);
  if (!scope.success) notFound();
  const id = scope.data;
  if (!(await builder.readSite(id))) notFound();
  const [collections, pages, query] = await Promise.all([
    (await getPageForgeCollectionRepository()).list(id),
    builder.listPages(id),
    searchParams,
  ]);
  const collection = collections.find(({ slug }) => slug === query.collection);
  const entry = collection?.entries.find(({ slug }) => slug === query.entry);
  if ((query.collection && !collection) || (query.entry && !entry)) notFound();
  return (
    <CollectionsView
      collection={collection}
      collections={collections}
      entry={entry}
      pages={pages}
      result={query.result}
      save={saveCollection.bind(null, id, collection?.slug)}
      saveEntry={collection && saveCollectionEntry.bind(null, id, collection.slug, entry?.slug)}
      siteId={id}
    />
  );
}
