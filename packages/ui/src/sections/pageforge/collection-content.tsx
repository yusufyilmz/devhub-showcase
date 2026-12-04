import type { CustomSection } from "@shared/config";
import type { PageForgeCollectionProjection } from "@shared/lib/repositories/pageforge-collections";

import { BlogPageSection } from "../blog-page-section/BlogPageSection";
import { Post } from "../blog-page-section/Post";
import { PostsGridSection } from "../posts-grid-section/PostsGridSection";
import { PropertySection } from "../property-section/PropertySection";
import { ShopItemsSection } from "../shop-items-section/ShopItemsSection";

type Entry = PageForgeCollectionProjection["entries"][number];

const availabilityLabels = {
  available: "Available",
  inquiry: "On inquiry",
  unavailable: "Unavailable",
};

function item(entry: Entry, url: string, language?: string): CustomSection["items"][number] {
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
}: {
  collection: PageForgeCollectionProjection;
  embedded?: boolean;
  href: (path: string) => string;
  language?: string;
}) {
  const section: CustomSection = {
    id: `custom-${collection.slug}`,
    items: collection.entries.map((entry) =>
      item(entry, href(`${collection.slug}/${entry.slug}`), language),
    ),
    options: { description: collection.entries.length ? undefined : "No entries are available." },
    renderer: "cards",
    title: collection.title,
    visible: true,
  };
  const View = {
    post: embedded ? PostsGridSection : BlogPageSection,
    product: ShopItemsSection,
    property: PropertySection,
  }[collection.kind];
  return (
    <div>
      <View section={section} />
      {embedded && (
        <a className="underline underline-offset-4" href={href(collection.slug)}>
          Browse {collection.title}
        </a>
      )}
    </div>
  );
}

export function PageForgeCollectionDetail({
  entry,
  language,
}: {
  entry: Entry;
  language?: string;
}) {
  return <Post item={item(entry, "", language)} showTitle={false} />;
}
