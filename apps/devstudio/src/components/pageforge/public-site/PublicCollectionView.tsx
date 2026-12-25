import {
  PageForgeCollectionDetail,
  PageForgeCollectionList,
  PageForgePageComposition,
} from "@internal/pageforge/renderer";
import type { PageForgeCollectionProjection, PageForgeSettings } from "@internal/types";
import { Button } from "@mystudio/ui/button";
import { Label } from "@mystudio/ui/label";
import { SelectField, SelectItem } from "@mystudio/ui/select";

import { collectionPageUrl } from "@/lib/pageforge/public-site/public-collection";
import { pageForgePublicUrl } from "@/lib/pageforge/publishing/domain-routing";
import { publicSitePath } from "@/lib/pageforge/routes";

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
          <Button className="w-fit" href={index} variant="link">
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
              <Label className="grid gap-xs">
                Filter by tag
                <SelectField defaultValue={tag} emptyLabel="All tags" name="tag">
                  {collection.tags.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectField>
              </Label>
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
              <Button href={collectionPageUrl(index, tag, collection.page - 1)} variant="outline">
                Previous page
              </Button>
            )}
            {collection.total > collection.page * 12 && (
              <Button href={collectionPageUrl(index, tag, collection.page + 1)} variant="outline">
                Next page
              </Button>
            )}
          </nav>
        </>
      )}
    </PageForgePageComposition>
  );
}
