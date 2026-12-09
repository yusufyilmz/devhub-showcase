"use client";

import { useEffect, useState } from "react";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../core/carousel";
import {
  NativeCoverVideo,
  type NativeCoverVideoOptions,
} from "../../display/media/NativeCoverVideo";
import { isSectionImage } from "../../display/media/section-image";

type CoverImage = { src: string; alt: string };

export type BlogPostCoverOptions =
  | ({ kind: "image" } & CoverImage)
  | ({ kind: "video" } & NativeCoverVideoOptions)
  | { kind: "carousel"; images: readonly (CoverImage & { id: string })[] };

const coverClassName = "relative aspect-[1.28] min-w-0 overflow-hidden rounded-xl bg-muted";

function BlogCoverImage({ src, alt }: CoverImage) {
  return (
    // biome-ignore lint/performance/noImgElement: This shared UI component renders consumer-provided assets without Next.js.
    <img
      alt={alt}
      className="block size-full object-cover"
      referrerPolicy="no-referrer"
      src={src}
    />
  );
}

function BlogCoverCarousel({ images }: { images: readonly (CoverImage & { id: string })[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const selectCurrent = () => setSelected(api.selectedScrollSnap());
    selectCurrent();
    api.on("select", selectCurrent).on("reInit", selectCurrent);
    return () => {
      api.off("select", selectCurrent).off("reInit", selectCurrent);
    };
  }, [api]);

  const slides = images.filter(({ src }) => isSectionImage(src));
  if (!slides.length) return null;

  return (
    <Carousel
      aria-label="Cover images"
      className={coverClassName}
      data-cover="carousel"
      opts={{ loop: slides.length > 1 }}
      setApi={setApi}
    >
      <CarouselContent className="ml-0">
        {slides.map(({ id, ...image }, index) => (
          <CarouselItem aria-current={index === selected || undefined} className="pl-0" key={id}>
            <div className="aspect-[1.28]">
              <BlogCoverImage {...image} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      {slides.length > 1 && (
        <div className="absolute right-2 bottom-2 flex gap-1 rounded-lg bg-background p-1">
          <CarouselPrevious
            aria-label="Previous cover image"
            placement="inline"
            variant="default"
          />
          <CarouselNext aria-label="Next cover image" placement="inline" variant="default" />
        </div>
      )}
    </Carousel>
  );
}

export function BlogPostCover({ cover, title }: { cover: BlogPostCoverOptions; title: string }) {
  if (cover.kind === "image") {
    if (!isSectionImage(cover.src)) return null;
    return (
      <div className={coverClassName} data-cover="image">
        <BlogCoverImage {...cover} />
      </div>
    );
  }
  if (cover.kind === "video") {
    return (
      <NativeCoverVideo
        captions={cover.captions}
        className={coverClassName}
        key={cover.src}
        playLabel="Play cover video"
        poster={cover.poster}
        src={cover.src}
        title={title}
      />
    );
  }
  return <BlogCoverCarousel images={cover.images} />;
}
