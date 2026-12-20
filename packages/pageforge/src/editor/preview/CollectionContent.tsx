import type { PageForgeCollectionProjection, PageForgePage } from "@internal/types";
import { CollectionDetail, CollectionList } from "@mydevstudio/ui/sections/composition";

type Entry = PageForgeCollectionProjection["entries"][number];

const availabilityLabels = {
  available: "Available",
  inquiry: "On inquiry",
  unavailable: "Unavailable",
};

function item(entry: Entry, url: string, language?: string) {
  const currency =
    entry.price &&
    new Intl.NumberFormat(language?.split("-")[0] || "en", {
      currency: entry.price.currency,
      style: "currency",
    }).format(entry.price.amount);
  return {
    body: entry.body ?? entry.summary,
    id: entry.slug,
    period: entry.byline || entry.location,
    summary: entry.summary,
    title: entry.title,
    url,
    value: [currency, entry.availability && availabilityLabels[entry.availability]]
      .filter(Boolean)
      .join(" · "),
  };
}

export function PageForgeCollectionList({
  collection,
  embedded,
  href,
  language,
  layout,
}: {
  collection: PageForgeCollectionProjection;
  embedded?: boolean;
  href: (path: string) => string;
  language?: string;
  layout?: PageForgePage["layout"];
}) {
  const renderer =
    layout === "gallery"
      ? "gallery"
      : layout === "split-scroll" || collection.kind === "post"
        ? "list"
        : "cards";
  return (
    <CollectionList
      browseHref={embedded ? href(collection.slug) : undefined}
      entries={collection.entries.map((entry) =>
        item(entry, href(`${collection.slug}/${entry.slug}`), language),
      )}
      layout={renderer}
      title={collection.title}
    />
  );
}

export function PageForgeCollectionDetail({
  entry,
  kind,
  language,
}: {
  entry: Entry;
  kind: PageForgeCollectionProjection["kind"];
  language?: string;
}) {
  return <CollectionDetail article={kind === "post"} entry={item(entry, "", language)} />;
}
