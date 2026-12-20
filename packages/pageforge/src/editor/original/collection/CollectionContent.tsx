import type { PageForgeCollectionProjection, PageForgePage } from "@internal/types";
import { Card } from "@mydevstudio/ui/card";
import { cn } from "@mydevstudio/ui/cn";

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
    <div className="grid gap-md" data-collection-layout={renderer}>
      <h2 className="text-2xl font-semibold">{collection.title}</h2>
      {!collection.entries.length && <p>No entries are available.</p>}
      <ul
        className={cn(
          "grid gap-md",
          renderer === "gallery" && "@min-[40rem]:grid-cols-3",
          renderer === "cards" && "@min-[40rem]:grid-cols-2",
        )}
      >
        {collection.entries.map((entry) => {
          const content = item(entry, href(`${collection.slug}/${entry.slug}`), language);
          return (
            <li key={entry.slug}>
              <Card className="grid h-full gap-sm p-lg">
                <h3 className="font-semibold">
                  <a className="underline underline-offset-4" href={content.url}>
                    {content.title}
                  </a>
                </h3>
                {content.period && (
                  <p className="text-sm text-muted-foreground">{content.period}</p>
                )}
                {content.value && <p className="font-medium">{content.value}</p>}
                {content.body && <p className="line-clamp-4 whitespace-pre-wrap">{content.body}</p>}
              </Card>
            </li>
          );
        })}
      </ul>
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
    return (
      <article className="grid max-w-prose gap-md">
        {content.period && <p className="text-muted-foreground">{content.period}</p>}
        {content.body && <p className="whitespace-pre-wrap wrap-break-word">{content.body}</p>}
      </article>
    );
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
