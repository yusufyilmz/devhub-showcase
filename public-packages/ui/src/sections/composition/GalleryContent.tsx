"use client";

import Image from "next/image";
import { useState } from "react";

import { ImagePlus } from "lucide-react";

import { Button } from "../../actions/button";
import { Lightbox } from "../../displays/lightbox";
import { cn } from "../../styles/cn";

export type GalleryImage = { id: string; src: string; alt: string; caption?: string };
export type GalleryPhoto = GalleryImage & { title: string };
export type GalleryLabels = { empty: string; open: string };
export type GalleryData = {
  body?: string;
  images: readonly GalleryImage[];
  labels?: GalleryLabels;
  /** Render empty tiles when previewing a collection. */
  placeholders?: boolean;
};

/** Grid columns and the per-tile shape for each gallery variant. */
const layouts = {
  featured: {
    item: (index: number) => (index === 0 ? "col-span-2 row-span-2" : ""),
    list: "grid grid-flow-dense grid-cols-2 gap-sm @min-[48rem]:grid-cols-4",
    tile: (index: number) => (index === 0 ? "aspect-square @min-[48rem]:h-full" : "aspect-square"),
  },
  grid: {
    item: () => "",
    list: "grid grid-cols-2 gap-sm @min-[40rem]:grid-cols-3 @min-[64rem]:grid-cols-4",
    tile: () => "aspect-square",
  },
  masonry: {
    item: () => "mb-sm break-inside-avoid",
    list: "columns-2 gap-sm @min-[48rem]:columns-3",
    tile: () => "",
  },
} as const;

type Variant = keyof typeof layouts;

export function GalleryContent({
  body,
  images,
  variant,
  labels,
  placeholders = false,
}: GalleryData & { variant: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const text = labels ?? { empty: "Add photos in the page editor", open: "Open photo" };
  const layout = layouts[(Object.hasOwn(layouts, variant) ? variant : "grid") as Variant];
  const seen = new Map<string, number>();
  const photos = images.map((image) => {
    // An image may appear twice; the occurrence count keeps keys stable.
    const count = (seen.get(image.id) ?? 0) + 1;
    seen.set(image.id, count);
    return { ...image, key: `${image.id}#${count}` };
  });

  if (!photos.length) {
    if (!placeholders) return body ? <Lede body={body} /> : null;
    return (
      <div className="grid gap-lg">
        {body && <Lede body={body} />}
        <ul aria-label={text.empty} className={layout.list}>
          {Array.from({ length: variant === "featured" ? 5 : 6 }, (_value, position) => (
            <li
              className={cn(
                layout.item(position),
                "grid place-items-center rounded-lg border border-border border-dashed bg-muted text-muted-foreground",
                layout.tile(position) || (position % 2 ? "aspect-[3/4]" : "aspect-[4/3]"),
              )}
              // biome-ignore lint/suspicious/noArrayIndexKey: Static placeholder tiles have no identity.
              key={position}
            >
              <ImagePlus aria-hidden className="size-6" />
            </li>
          ))}
        </ul>
        <p className="text-center text-muted-foreground text-sm">{text.empty}</p>
      </div>
    );
  }

  const items = photos.map(({ alt, caption, key, src }, position) =>
    lightboxItem({
      alt,
      caption,
      id: key,
      src,
      title: caption || alt || `${position + 1} / ${photos.length}`,
    }),
  );

  return (
    <div className="grid gap-lg">
      {body && <Lede body={body} />}
      <ul className={layout.list}>
        {photos.map(({ alt, caption, key, src }, position) => (
          <li className={layout.item(position)} key={key}>
            <figure className="grid h-full gap-xs">
              <Button
                aria-label={`${text.open}: ${alt || caption || position + 1}`}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-lg bg-muted",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  layout.tile(position),
                )}
                onClick={() => setIndex(position)}
                type="button"
                variant="ghost"
              >
                {variant === "masonry" ? (
                  <Image
                    alt={alt}
                    className="h-auto w-full transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                    height={600}
                    sizes="(min-width: 768px) 33vw, 50vw"
                    src={src}
                    unoptimized
                    width={800}
                  />
                ) : (
                  <Image
                    alt={alt}
                    className="absolute inset-0 size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                    fill
                    sizes={
                      variant === "featured" && position === 0
                        ? "(min-width: 768px) 50vw, 100vw"
                        : "(min-width: 768px) 25vw, 50vw"
                    }
                    src={src}
                    unoptimized
                  />
                )}
              </Button>
              {caption && (
                <figcaption className="wrap-break-word text-muted-foreground text-sm">
                  {caption}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
      <Lightbox index={index} items={items} onIndexChange={setIndex} />
    </div>
  );
}

function Lede({ body }: { body: string }) {
  return (
    <p className="max-w-prose whitespace-pre-wrap wrap-break-word text-lg text-muted-foreground leading-relaxed">
      {body}
    </p>
  );
}

function lightboxItem({ id, title, src, alt, caption }: GalleryPhoto) {
  const content = (
    <div className="relative aspect-video w-full" key={id}>
      <Image
        alt={alt}
        className="absolute inset-0 size-full object-contain"
        fill
        sizes="90vw"
        src={src}
        unoptimized
      />
    </div>
  );
  return { content, description: caption, id, thumbnail: content, title };
}

export function GalleryCover({
  photos,
  photo,
}: {
  photos: readonly GalleryPhoto[];
  photo: GalleryPhoto;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const items = photos.map(lightboxItem);
  return (
    <Lightbox
      index={index}
      items={items}
      onIndexChange={(next) =>
        setIndex(
          index === null && next !== null ? photos.findIndex(({ id }) => id === photo.id) : next,
        )
      }
      trigger={
        <Button
          aria-label={`View ${photo.title}`}
          className="relative aspect-video h-auto w-full overflow-hidden"
          variant="outline"
        >
          <Image
            alt={photo.alt}
            className="absolute inset-0 size-full object-cover"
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
