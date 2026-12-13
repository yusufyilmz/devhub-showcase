"use client";

import { useState } from "react";

import { Button } from "../../../actions";
import { isSectionImage } from "../../../display/media/iis-section-image";
import { GalleryLightbox } from "../../../overlays/gallery-lightbox/GalleryLightbox";
import { galleryCollectionStyles } from "./styles";
import type { GalleryCollectionOptions } from "./types";

export function GalleryCollection({
  section,
  size,
}: GalleryCollectionOptions & { size?: "sm" | "md" | "lg" }) {
  const [index, setIndex] = useState<number | null>(null);
  const items = section.items.filter((item) => isSectionImage(item.imageUrl));
  const image = (item: (typeof items)[number]) => (
    // biome-ignore lint/performance/noImgElement: user supplied URL; the browser loads it directly, never the app server.
    <img alt={item.title} loading="lazy" src={item.imageUrl} />
  );
  return (
    <>
      <div className={galleryCollectionStyles.element1}>
        {items.map((item, itemIndex) => (
          <Button
            aria-label={`View ${item.title}`}
            className="grid h-auto min-w-0 grid-cols-[minmax(0,1fr)] gap-s rounded-lg border-border/75 bg-card p-sm text-start whitespace-normal wrap-anywhere hover:border-primary/40 [&_img]:aspect-[4/3] [&_img]:w-full [&_img]:rounded-md [&_img]:object-cover"
            key={item.id}
            onClick={() => {
              const selected = itemIndex;
              window.setTimeout(() => setIndex(selected), 0);
            }}
            variant="outline"
          >
            {image(item)}
            <span>{item.title}</span>
          </Button>
        ))}
      </div>
      <GalleryLightbox
        index={index}
        items={items.map((item) => ({
          content: image(item),
          description: item.body,
          id: item.id,
          thumbnail: image(item),
          title: item.title,
        }))}
        onIndexChange={setIndex}
        size={size}
      />
    </>
  );
}
