"use client";

import { useState } from "react";

import { Button } from "../../actions/button";
import { Lightbox } from "../../displays/lightbox";
import { isSectionImage } from "../content/section-image";
import { galleryCollectionStyles } from "./gallery-styles";
import type { GalleryCollectionOptions } from "./gallery-types";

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
            onClick={() => setIndex(itemIndex)}
            variant="outline"
          >
            {image(item)}
            <span>{item.title}</span>
          </Button>
        ))}
      </div>
      <Lightbox
        className={size === "sm" ? "max-w-3xl" : size === "md" ? "max-w-5xl" : undefined}
        index={index}
        items={items.map((item) => ({
          content: image(item),
          description: item.body,
          id: item.id,

          title: item.title,
        }))}
        onIndexChange={setIndex}
      />
    </>
  );
}
