import { getMessages, type Locale } from "@internal/config/i18n";
import { EntryForm, SlugInput } from "@internal/pageforge/site-builder";
import type { PageForgeCollectionDraft, PageForgeReview } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

import { collectionsPath, releasePath, sitePath } from "@/features/pageforge/routes";

type Entry = PageForgeCollectionDraft["entries"][number];
type Page = { id: string; title: string };
type Save = (form: FormData) => Promise<void>;

const results = ["capacity", "duplicate", "invalid", "paused", "saved", "stale"] as const;
const field = "grid gap-xs";
const panel = "grid min-w-0 content-start gap-md rounded-xl border border-border bg-card p-lg";
type Props = {
  collection?: PageForgeCollectionDraft;
  collections: PageForgeCollectionDraft[];
  entry?: Entry;
  live?: NonNullable<PageForgeReview["liveCollections"]>[number];
  locale: Locale;
  pages: Page[];
  publicUrl?: string;
  result?: string;
  save: Save;
  saveEntry?: Save;
  siteId: string;
  staged?: boolean;
};

function releaseState(entry: Entry, staged: boolean | undefined, live?: { changed: boolean }) {
  if (staged === undefined) return "unknown";
  const included = staged && entry.status === "published";
  if (live) {
    if (!included) return "removed";
    return live.changed ? "changed" : "live";
  }
  if (included) return "pending";
  return entry.status === "withdrawn" ? "withdrawn" : "draft";
}

function Entries({
  collection,
  entry,
  live,
  locale,
  publicUrl,
  siteId,
  staged,
}: Props & { collection: PageForgeCollectionDraft }) {
  const labels = getMessages(locale).studio.collections;
  const current = new Map(live?.entries.map((item) => [item.slug, item]));
  return (
    <section aria-labelledby="entry-list" className="grid min-w-0 gap-md">
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <h2 className="text-xl font-semibold" id="entry-list">
          {labels.entries} · {collection.entries.length}
        </h2>
        <div className="flex flex-wrap gap-sm">
          {publicUrl && (
            <Button href={publicUrl} variant="outline">
              {labels.public}
            </Button>
          )}
          <Button href={`${collectionsPath(siteId, collection.slug)}#entry-form`}>
            {labels.newEntry}
          </Button>
        </div>
      </div>
      {staged === false && (
        <div>
          <p className="font-medium">{labels.excluded}</p>
          <p>{labels.excludedHint}</p>
        </div>
      )}
      {collection.entries.length ? (
        <ul className="grid gap-md sm:grid-cols-2 lg:grid-cols-3">
          {collection.entries.map((item) => {
            const { slug, title } = item;
            const released = current.get(slug);
            const status = releaseState(item, staged, released);
            return (
              <li className={panel} key={slug}>
                <span className="text-sm font-medium text-primary">{labels[status]}</span>
                <a
                  aria-current={entry?.slug === slug ? "page" : undefined}
                  className="break-words text-lg font-semibold underline underline-offset-4"
                  href={`${collectionsPath(siteId, collection.slug, slug)}#entry-form`}
                >
                  {title}
                </a>
                <code className="break-all text-sm text-muted-foreground">
                  /{collection.slug}/{slug}
                </code>
                {released && publicUrl && (
                  <Button
                    aria-label={`${labels.open} · ${title}`}
                    className="w-fit"
                    href={`${publicUrl}/${slug}`}
                    variant="outline"
                  >
                    {labels.open}
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p>{labels.emptyEntries}</p>
      )}
    </section>
  );
}

export function CollectionsView(props: Props) {
  const { collection, collections, entry, locale, pages, result, save, saveEntry, siteId } = props;
  const labels = getMessages(locale).studio.collections;
  const message = results.find((key) => key === result);
  return (
    <main
      className="mx-auto grid w-full max-w-6xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div className="grid gap-sm">
        <div className="flex flex-wrap gap-sm">
          <Button href={sitePath(siteId)} variant="link">
            {labels.site}
          </Button>
          <Button href={releasePath(siteId)} variant="outline">
            {labels.release}
          </Button>
        </div>
        <h1 className="text-3xl font-semibold">{collection?.title ?? labels.title}</h1>
        <p className="text-muted-foreground">{labels.help}</p>
      </div>
      {message && <p role={message === "saved" ? "status" : "alert"}>{labels[message]}</p>}
      <nav aria-label={labels.title} className="flex flex-wrap gap-sm">
        <Button
          aria-current={!collection ? "page" : undefined}
          href={collectionsPath(siteId)}
          variant="outline"
        >
          {labels.new}
        </Button>
        {collections.map(({ slug, title }) => (
          <Button
            aria-current={slug === collection?.slug ? "page" : undefined}
            href={collectionsPath(siteId, slug)}
            key={slug}
            variant="outline"
          >
            {title}
          </Button>
        ))}
      </nav>
      {!collections.length && (
        <section>
          <h2 className="text-xl font-semibold">{labels.empty}</h2>
          <p>{labels.emptyDetail}</p>
        </section>
      )}
      {collection && saveEntry && <Entries {...props} collection={collection} />}
      <div
        className={collection ? "grid min-w-0 items-start gap-lg md:grid-cols-2" : "grid max-w-xl"}
      >
        <form action={save} className={panel} key={collection?.slug ?? "new"}>
          <h2 className="text-xl font-semibold">{collection ? labels.settings : labels.create}</h2>
          <Input name="revision" type="hidden" value={collection?.revision ?? 0} />
          <SlugInput value={collection?.slug} />
          <Label className={field}>
            {labels.collection}
            <Input defaultValue={collection?.title} maxLength={120} name="title" required />
          </Label>
          {collection ? (
            <Input name="kind" type="hidden" value={collection.kind} />
          ) : (
            <Label className={field}>
              {labels.type}
              <SelectField defaultValue="post" name="kind">
                <SelectItem value="post">{labels.posts}</SelectItem>
                <SelectItem value="product">{labels.products}</SelectItem>
                <SelectItem value="property">{labels.properties}</SelectItem>
              </SelectField>
            </Label>
          )}
          <fieldset className="grid gap-xs">
            <legend className="mb-xs font-medium">{labels.display}</legend>
            {pages.length ? (
              pages.map(({ id, title }) => (
                <Label className="flex items-center gap-sm" key={id}>
                  <input
                    defaultChecked={collection?.pageIds.includes(id)}
                    name="page"
                    type="checkbox"
                    value={id}
                  />
                  {title}
                </Label>
              ))
            ) : (
              <p>{labels.noPages}</p>
            )}
          </fieldset>
          <Button className="w-fit" type="submit">
            {labels.save}
          </Button>
        </form>
        {collection && saveEntry && (
          <div className="min-w-0 scroll-mt-24" id="entry-form" tabIndex={-1}>
            <EntryForm collection={collection} entry={entry} save={saveEntry} />
          </div>
        )}
      </div>
    </main>
  );
}
