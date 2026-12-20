import { EntryForm, SlugInput, entryStatuses as statuses } from "@internal/pageforge/site-builder";
import type { PageForgeCollectionDraft } from "@internal/types";
import { Button } from "@mydevstudio/ui/button";
import { Input } from "@mydevstudio/ui/input";
import { Label } from "@mydevstudio/ui/label";
import { SelectField, SelectItem } from "@mydevstudio/ui/select";

import { collectionsPath, releasePath, sitePath } from "@/features/pageforge/routes";

type Entry = PageForgeCollectionDraft["entries"][number];
type Page = { id: string; title: string };
type Save = (form: FormData) => Promise<void>;

const results = {
  capacity: "This site has reached its collection or entry limit.",
  duplicate: "An authored page or historical page route already uses that slug.",
  invalid: "Check the fields and select pages from this site.",
  paused: "Draft writes are temporarily paused.",
  saved: "Draft saved. Review publication when ready to update the live site.",
  stale: "This draft changed. Review the latest values and submit again.",
};
const field = "grid gap-xs";
const panel = "grid gap-md rounded-xl border border-border bg-card p-lg";

export function CollectionsView({
  collection,
  collections,
  entry,
  pages,
  result,
  save,
  saveEntry,
  siteId,
}: {
  collection?: PageForgeCollectionDraft;
  collections: PageForgeCollectionDraft[];
  entry?: Entry;
  pages: Page[];
  result?: string;
  save: Save;
  saveEntry?: Save;
  siteId: string;
}) {
  return (
    <main
      className="mx-auto grid w-full max-w-4xl gap-lg px-md py-xl"
      id="admin-content"
      tabIndex={-1}
    >
      <div className="grid gap-sm">
        <div className="flex flex-wrap gap-sm">
          <Button href={sitePath(siteId)} variant="link">
            Site settings
          </Button>
          <Button href={releasePath(siteId)} variant="outline">
            Review publication
          </Button>
        </div>
        <h1 className="text-3xl font-semibold">Collections</h1>
      </div>
      {result && Object.hasOwn(results, result) && (
        <p role="status">{results[result as keyof typeof results]}</p>
      )}
      <nav aria-label="Collections" className="flex flex-wrap gap-sm">
        <Button
          aria-current={!collection ? "page" : undefined}
          href={collectionsPath(siteId)}
          variant="outline"
        >
          New collection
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
      <form action={save} className={panel} key={collection?.slug ?? "new"}>
        <h2 className="text-xl font-semibold">
          {collection ? "Collection settings" : "Create collection"}
        </h2>
        <Input name="revision" type="hidden" value={collection?.revision ?? 0} />
        <SlugInput value={collection?.slug} />
        <Label className={field}>
          Collection title
          <Input defaultValue={collection?.title} maxLength={120} name="title" required />
        </Label>
        {collection ? (
          <Input name="kind" type="hidden" value={collection.kind} />
        ) : (
          <Label className={field}>
            Type
            <SelectField defaultValue="post" name="kind">
              <SelectItem value="post">Posts</SelectItem>
              <SelectItem value="product">Products</SelectItem>
              <SelectItem value="property">Properties</SelectItem>
            </SelectField>
          </Label>
        )}
        <fieldset className="grid gap-xs">
          <legend className="mb-xs font-medium">Display the collection on these pages</legend>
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
            <p>Add a page first to display a collection on it.</p>
          )}
        </fieldset>
        <Button className="w-fit" type="submit">
          Save collection
        </Button>
      </form>
      {collection && saveEntry && (
        <>
          <section className={panel}>
            <h2 className="text-xl font-semibold">Entries</h2>
            <Button
              className="w-fit"
              href={collectionsPath(siteId, collection.slug)}
              variant="outline"
            >
              New entry
            </Button>
            {collection.entries.length ? (
              <ul className="grid gap-xs">
                {collection.entries.map(({ slug, status, title }) => (
                  <li key={slug}>
                    <Button
                      aria-current={entry?.slug === slug ? "page" : undefined}
                      href={collectionsPath(siteId, collection.slug, slug)}
                      variant="link"
                    >
                      {title}
                    </Button>
                    <span>{statuses[status]}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>This collection has no entries.</p>
            )}
          </section>
          <EntryForm collection={collection} entry={entry} save={saveEntry} />
        </>
      )}
    </main>
  );
}
