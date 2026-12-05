"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "cn";
import { ImagePlus } from "lucide-react";

import type { PageForgeGallerySection } from "@shared/lib/schemas/pageforge";

import { StudioButton } from "../../buttons/studio-button";
import { GalleryLightbox } from "../../overlays/gallery-lightbox/GalleryLightbox";

type ResolveAsset = (assetId: string) => string | undefined;

const copy = {
  en: { empty: "Add photos in the page editor", open: "Open photo" },
  tr: { empty: "Fotoğrafları sayfa düzenleyicisinden ekleyin", open: "Fotoğrafı aç" },
} as const;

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

export function PageForgeGalleryContent({
  section,
  variant,
  assetUrl,
  language,
  placeholders = false,
}: {
  section: PageForgeGallerySection;
  variant: string;
  assetUrl?: ResolveAsset;
  language?: string;
  /** Show empty tiles in Studio previews; published pages never show them. */
  placeholders?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const text = copy[language?.startsWith("tr") ? "tr" : "en"];
  const layout = layouts[(variant in layouts ? variant : "grid") as Variant];
  const seen = new Map<string, number>();
  const photos = section.images.flatMap((image) => {
    const src = assetUrl?.(image.assetId);
    if (!src) return [];
    // An image may appear twice; the occurrence count keeps keys stable.
    const count = (seen.get(image.assetId) ?? 0) + 1;
    seen.set(image.assetId, count);
    return [{ ...image, key: `${image.assetId}#${count}`, src }];
  });

  if (!photos.length) {
    if (!placeholders) return section.body ? <Lede body={section.body} /> : null;
    return (
      <div className="grid gap-lg">
        {section.body && <Lede body={section.body} />}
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

  const items = photos.map(({ alt, caption, key, src }, position) => {
    const content = (
      <div className="relative aspect-video w-full" key={key}>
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
    return {
      content,
      description: caption,
      id: key,
      thumbnail: content,
      title: caption || alt || `${position + 1} / ${photos.length}`,
    };
  });

  return (
    <div className="grid gap-lg">
      {section.body && <Lede body={section.body} />}
      <ul className={layout.list}>
        {photos.map(({ alt, caption, key, src }, position) => (
          <li className={layout.item(position)} key={key}>
            <figure className="grid h-full gap-xs">
              <StudioButton
                aria-label={`${text.open}: ${alt || caption || position + 1}`}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-lg bg-muted",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  layout.tile(position),
                )}
                onClick={() => setIndex(position)}
                type="button"
                variant="unstyled"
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
              </StudioButton>
              {caption && (
                <figcaption className="wrap-break-word text-muted-foreground text-sm">
                  {caption}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
      <GalleryLightbox index={index} items={items} onIndexChange={setIndex} size="lg" />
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
