import type { PageForgeCollectionDraft } from "@shared/types";
import { Button } from "@shared/ui/button";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { Textarea } from "@shared/ui/textarea";
import { NativeSelect } from "@shared/ui_old/native-select";

import { collectionsPath, releasePath, sitePath } from "@/services/pageforge/builder-paths";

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
const statuses = {
  draft: "Draft",
  published: "Include in next release",
  withdrawn: "Withdraw on next release",
};
const field = "grid gap-xs";
const panel = "grid gap-md rounded-xl border border-border bg-card p-lg";

function SlugInput({ value }: { value?: string }) {
  return (
    <Label className={field}>
      URL slug
      <Input
        defaultValue={value}
        maxLength={64}
        name="slug"
        pattern="[a-z0-9]+(-[a-z0-9]+)*"
        readOnly={!!value}
        required
      />
    </Label>
  );
}

function EntryForm({
  collection,
  entry,
  save,
}: {
  collection: PageForgeCollectionDraft;
  entry?: Entry;
  save: Save;
}) {
  return (
    <form action={save} className={panel} key={entry?.slug ?? "new"}>
      <h2 className="text-xl font-semibold">{entry ? "Edit entry" : "New entry"}</h2>
      <Input name="revision" type="hidden" value={entry?.revision ?? 0} />
      <SlugInput value={entry?.slug} />
      <Label className={field}>
        Entry title
        <Input defaultValue={entry?.title} maxLength={120} name="title" required />
      </Label>
      <Label className={field}>
        Summary
        <Textarea defaultValue={entry?.summary} maxLength={400} name="summary" rows={2} />
      </Label>
      <Label className={field}>
        Body
        <Textarea defaultValue={entry?.body} maxLength={12000} name="body" rows={8} />
      </Label>
      <Label className={field}>
        Tags, separated by commas
        <Input defaultValue={entry?.tags.join(", ")} maxLength={330} name="tags" />
      </Label>
      {collection.kind === "post" ? (
        <Label className={field}>
          Byline
          <Input defaultValue={entry?.byline} maxLength={120} name="byline" />
        </Label>
      ) : (
        <>
          <Label className={field}>
            Availability
            <NativeSelect defaultValue={entry?.availability ?? "inquiry"} name="availability">
              <option value="inquiry">On inquiry</option>
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </NativeSelect>
          </Label>
          <div className="grid gap-md sm:grid-cols-2">
            <Label className={field}>
              Price
              <Input
                defaultValue={entry?.price?.amount}
                max={1_000_000_000}
                min={0}
                name="amount"
                step="0.01"
                type="number"
              />
            </Label>
            <Label className={field}>
              Currency
              <NativeSelect defaultValue={entry?.price?.currency ?? "EUR"} name="currency">
                <option>EUR</option>
                <option>GBP</option>
                <option>USD</option>
                <option>TRY</option>
              </NativeSelect>
            </Label>
          </div>
        </>
      )}
      {collection.kind === "property" && (
        <Label className={field}>
          Location
          <Input defaultValue={entry?.location} maxLength={120} name="location" />
        </Label>
      )}
      <Label className={field}>
        Release status
        <NativeSelect defaultValue={entry?.status ?? "draft"} name="status">
          {Object.entries(statuses).map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </NativeSelect>
      </Label>
      <Button className="w-fit" type="submit">
        Save entry
      </Button>
    </form>
  );
}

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
          <Button href={sitePath(siteId)} presentation="expressive" variant="link">
            Site settings
          </Button>
          <Button href={releasePath(siteId)} presentation="expressive" variant="outline">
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
          presentation="expressive"
          variant="outline"
        >
          New collection
        </Button>
        {collections.map(({ slug, title }) => (
          <Button
            aria-current={slug === collection?.slug ? "page" : undefined}
            href={collectionsPath(siteId, slug)}
            key={slug}
            presentation="expressive"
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
            <NativeSelect name="kind">
              <option value="post">Posts</option>
              <option value="product">Products</option>
              <option value="property">Properties</option>
            </NativeSelect>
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
              presentation="expressive"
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
                      presentation="expressive"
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
