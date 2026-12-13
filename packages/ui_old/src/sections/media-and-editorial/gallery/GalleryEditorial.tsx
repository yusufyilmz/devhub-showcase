import "./gallery-editorial.css";

import { safeLink } from "@shared/utils";

import { isSectionImage } from "../../../display/media/iis-section-image";
import { WorkMedia } from "../../../display/media/WorkMedia";
import type { GalleryCollectionOptions } from "./types";

export type GalleryEditorialLayout = "photography-mosaic" | "collection-showcase";

export function GalleryEditorial({
  items,
  layout,
}: {
  items: GalleryCollectionOptions["section"]["items"];
  layout: GalleryEditorialLayout;
}) {
  const collection = layout === "collection-showcase";
  const visibleItems = collection ? items : items.filter((item) => isSectionImage(item.imageUrl));
  if (!visibleItems.length) return null;

  return (
    <ol className="gallery-editorial" data-gallery-layout={layout}>
      {visibleItems.map((item) => (
        <li key={item.id}>
          <figure className="m-0 min-w-0">
            {isSectionImage(item.imageUrl) && (
              <div className="gallery-editorial-artwork">
                <WorkMedia imageUrl={item.imageUrl} title={item.title} />
              </div>
            )}
            {collection && (
              <figcaption className="grid min-w-0 gap-xs pt-xs text-start wrap-anywhere">
                <h3 className="m-0 text-base font-semibold leading-snug">
                  {safeLink(item.url) ? (
                    <a className="underline-offset-4 hover:underline" href={item.url}>
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                {item.value && <p className="m-0 text-sm text-muted-foreground">{item.value}</p>}
                {item.body && <p className="m-0 text-sm text-muted-foreground">{item.body}</p>}
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </ol>
  );
}
