import { Card } from "../../cards/card";
import { cn } from "../../styles/cn";

export type CollectionEntry = {
  title: string;
  body?: string;
  period?: string;
  value?: string;
  summary?: string;
};

export type CollectionListProps = {
  title: string;
  layout: "cards" | "gallery" | "list";
  entries: readonly (CollectionEntry & { id: string; url: string })[];
  browseHref?: string;
};

export function CollectionList({ title, entries, layout, browseHref }: CollectionListProps) {
  return (
    <div className="grid gap-md" data-collection-layout={layout}>
      <h2 className="text-2xl font-semibold">{title}</h2>
      {!entries.length && <p>No entries are available.</p>}
      <ul
        className={cn(
          "grid gap-md",
          layout === "gallery" && "@min-[40rem]:grid-cols-3",
          layout === "cards" && "@min-[40rem]:grid-cols-2",
        )}
      >
        {entries.map((content) => (
          <li key={content.id}>
            <Card className="grid h-full gap-sm p-lg">
              <h3 className="font-semibold">
                <a className="underline underline-offset-4" href={content.url}>
                  {content.title}
                </a>
              </h3>
              {content.period && <p className="text-sm text-muted-foreground">{content.period}</p>}
              {content.value && <p className="font-medium">{content.value}</p>}
              {content.body && <p className="line-clamp-4 whitespace-pre-wrap">{content.body}</p>}
            </Card>
          </li>
        ))}
      </ul>
      {browseHref && (
        <a className="underline underline-offset-4" href={browseHref}>
          Browse {title}
        </a>
      )}
    </div>
  );
}

export type CollectionDetailProps = { entry: CollectionEntry; article?: boolean };

export function CollectionDetail({ entry, article }: CollectionDetailProps) {
  if (article) {
    return (
      <article className="grid max-w-prose gap-md">
        {entry.period && <p className="text-muted-foreground">{entry.period}</p>}
        {entry.body && <p className="whitespace-pre-wrap wrap-break-word">{entry.body}</p>}
      </article>
    );
  }
  return (
    <section className="grid gap-md rounded-xl border border-border bg-card p-lg">
      {entry.value && <p className="font-semibold">{entry.value}</p>}
      {entry.period && <p className="text-muted-foreground">{entry.period}</p>}
      {entry.summary && <p>{entry.summary}</p>}
      {entry.body && entry.body !== entry.summary && (
        <p className="whitespace-pre-wrap wrap-break-word">{entry.body}</p>
      )}
    </section>
  );
}
