"use client";

import { useEffect, useState } from "react";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../core/carousel";
import {
  NativeCoverVideo,
  type NativeCoverVideoOptions,
} from "../../../display/media/NativeCoverVideo";
import { isSectionImage } from "../../../display/media/section-image";

type CoverImage = { src: string; alt: string };

export type BlogPostCoverOptions =
  | ({ kind: "image" } & CoverImage)
  | ({ kind: "video" } & NativeCoverVideoOptions)
  | { kind: "carousel"; images: readonly (CoverImage & { id: string })[] };

const coverAspectRatio = "aspect-[335/240] @min-[64rem]:aspect-[678/530]";
const coverClassName = `relative ${coverAspectRatio} min-w-0 overflow-hidden rounded-lg bg-muted @min-[64rem]:rounded-xl`;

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
            <div className={coverAspectRatio}>
              <BlogCoverImage {...image} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      {slides.length > 1 && (
        <div className="absolute end-3 bottom-3 flex items-center gap-s rounded-full bg-background/90 p-1.5 ps-sm">
          <span aria-live="polite" className="me-xs whitespace-nowrap text-xs font-medium">
            {String(selected + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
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
