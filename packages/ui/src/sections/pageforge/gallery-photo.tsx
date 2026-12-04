"use client";

import Image from "next/image";
import { useState } from "react";

import { Button } from "../../buttons/button";
import { GalleryLightbox } from "../../overlays/gallery-lightbox/GalleryLightbox";

type Photo = { id: string; title: string; src: string; alt: string; caption?: string };

export function PageForgeGalleryPhoto({ photos, photo }: { photos: Photo[]; photo: Photo }) {
  const [index, setIndex] = useState<number | null>(null);
  const items = photos.map(({ id, title, src, alt, caption }) => {
    const content = (
      <div className="relative aspect-video w-full" key={id}>
        <Image alt={alt} className="object-contain" fill sizes="90vw" src={src} unoptimized />
      </div>
    );
    return { content, description: caption, id, thumbnail: content, title };
  });
  return (
    <GalleryLightbox
      index={index}
      items={items}
      onIndexChange={(next) =>
        setIndex(index === null && next !== null ? photos.indexOf(photo) : next)
      }
      size="lg"
      trigger={
        <Button
          aria-label={`View ${photo.title}`}
          className="relative aspect-video h-auto w-full overflow-hidden"
          variant="outline"
        >
          <Image
            alt={photo.alt}
            className="object-cover"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            src={photo.src}
            unoptimized
          />
        </Button>
      }
    />
  );
}
