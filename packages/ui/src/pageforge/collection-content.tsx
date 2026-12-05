import type { CustomSection } from "@shared/config";
import type { PageForgeCollectionProjection } from "@shared/lib/repositories/pageforge-collections";
import type { PageForgePage } from "@shared/lib/schemas/pageforge";

import { BlogPageSection } from "../sections/blog-page-section/BlogPageSection";
import { Post } from "../sections/blog-page-section/Post";
import { PostsGridSection } from "../sections/posts-grid-section/PostsGridSection";
import { PropertySection } from "../sections/property-section/PropertySection";
import { ShopItemsSection } from "../sections/shop-items-section/ShopItemsSection";

type Entry = PageForgeCollectionProjection["entries"][number];

function contentLanguage(language: string | undefined) {
  const primary = language?.split("-")[0];
  return primary === "es" || primary === "tr" || primary === "en" ? primary : undefined;
}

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
  const section: CustomSection = {
    id: `custom-${collection.slug}`,
    items: collection.entries.map((entry) =>
      item(entry, href(`${collection.slug}/${entry.slug}`), language),
    ),
    options: { description: collection.entries.length ? undefined : "No entries are available." },
    renderer,
    title: collection.title,
    visible: true,
  };
  const View = {
    post: embedded ? PostsGridSection : BlogPageSection,
    product: ShopItemsSection,
    property: PropertySection,
  }[collection.kind];
  return (
    <div data-collection-layout={renderer}>
      <View language={contentLanguage(language)} section={section} />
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
  kind,
  language,
}: {
  entry: Entry;
  kind: PageForgeCollectionProjection["kind"];
  language?: string;
}) {
  const content = item(entry, "", language);
  if (kind === "post") {
    return <Post item={content} language={contentLanguage(language)} showTitle={false} />;
  }
  return (
    <section className="grid gap-md rounded-xl border border-border bg-card p-lg">
      {content.value && <p className="font-semibold">{content.value}</p>}
      {content.period && <p className="text-muted-foreground">{content.period}</p>}
      {entry.summary && <p>{entry.summary}</p>}
      {entry.body && entry.body !== entry.summary && (
        <p className="whitespace-pre-wrap wrap-break-word">{entry.body}</p>
      )}
    </section>
  );
}
