import type { PageForgeCollectionProjection, PageForgeSettings } from "@shared/types";
import { Button } from "@shared/ui/button";
import {
  PageForgeCollectionDetail,
  PageForgeCollectionList,
  PageForgePageComposition,
} from "@shared/ui_old/pageforge";

import { publicSitePath } from "@/services/pageforge/builder-paths";
import { pageForgePublicUrl } from "@/services/pageforge/domain-routing";

export function PublicCollectionView({
  collection,
  entry,
  handle,
  origin,
  settings,
  tag,
}: {
  collection: PageForgeCollectionProjection;
  entry?: PageForgeCollectionProjection["entries"][number];
  handle: string;
  origin?: string;
  settings: PageForgeSettings;
  tag: string;
}) {
  const index = origin
    ? pageForgePublicUrl(handle, collection.slug, origin)
    : publicSitePath(handle, collection.slug);
  const href = (path: string) => pageForgePublicUrl(handle, path, origin);
  function pageLink(page: number) {
    const params = new URLSearchParams();
    if (tag) params.set("tag", tag);
    if (page > 1) params.set("page", String(page));
    return `${index}${params.size ? `?${params}` : ""}`;
  }
  return (
    <PageForgePageComposition
      content={{
        document: {
          layout: collection.kind === "post" ? "flow" : "gallery",
          placements: [],
          schemaVersion: 1,
          title: entry?.title ?? collection.title,
        },
        sections: [],
      }}
      hrefForPage={(id) => (id === settings.homePageId ? href("") : undefined)}
      navigationLabels={{}}
      pageId=""
      settings={settings}
    >
      {entry ? (
        <>
          <Button className="w-fit" href={index} presentation="expressive" variant="link">
            Back to {collection.title}
          </Button>
          <PageForgeCollectionDetail
            entry={entry}
            kind={collection.kind}
            language={settings.language}
          />
        </>
      ) : (
        <>
          {collection.tags.length > 0 && (
            <form action={index} className="flex flex-wrap items-end gap-sm">
              <label className="grid gap-xs">
                Filter by tag
                <select
                  className="rounded-md border border-border bg-background px-sm py-xs"
                  defaultValue={tag}
                  name="tag"
                >
                  <option value="">All tags</option>
                  {collection.tags.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
              <Button type="submit" variant="outline">
                Filter
              </Button>
            </form>
          )}
          <PageForgeCollectionList
            collection={collection}
            href={href}
            language={settings.language}
            layout={collection.kind === "post" ? "flow" : "gallery"}
          />
          <nav aria-label="Collection pages" className="flex flex-wrap gap-sm">
            {collection.page > 1 && (
              <Button
                href={pageLink(collection.page - 1)}
                presentation="expressive"
                variant="outline"
              >
                Previous page
              </Button>
            )}
            {collection.total > collection.page * 12 && (
              <Button
                href={pageLink(collection.page + 1)}
                presentation="expressive"
                variant="outline"
              >
                Next page
              </Button>
            )}
          </nav>
        </>
      )}
    </PageForgePageComposition>
  );
}
