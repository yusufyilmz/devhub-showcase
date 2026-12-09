"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@shared/ui/button";
import { cn } from "cn";
import { ZoomIn } from "lucide-react";

import type { Messages } from "@mezatonline/i18n";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../components/carousel";
import { DecorativeIcon } from "../../components/decorative-icon";
import {
  GalleryLightbox,
  type GalleryLightboxItem,
  type GalleryLightboxLabels,
} from "../../components/gallery-lightbox";

const frameClassName = "relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-muted";

function EmptyFrame({ label }: { label: string }) {
  return (
    <figure
      className={cn(
        frameClassName,
        "grid place-items-center border border-border/70 p-6 text-center",
      )}
      data-slot="listing-media"
    >
      <figcaption className="text-sm text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export function LotGallery({
  labels,
  photos,
  title,
}: {
  labels: Messages["home"]["gallery"];
  photos: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const active = photos.length === 0 ? 0 : Math.min(index, photos.length - 1);
  const lightboxLabels: GalleryLightboxLabels = {
    close: labels.close,
    navigation: labels.navigation,
    next: labels.next,
    openFullPage: labels.openFullPage,
    preview: labels.preview,
    previous: labels.previous,
    showImage: labels.showImage,
  };
  const items = useMemo<GalleryLightboxItem[]>(
    () =>
      photos.map((src, photoIndex) => ({
        content: (
          <Image
            alt={title}
            className="max-h-[min(55dvh,32rem)] w-full object-contain"
            height={900}
            sizes="(max-width: 768px) 100vw, 40rem"
            src={src}
            unoptimized={src.startsWith("http")}
            width={1200}
          />
        ),
        id: `${photoIndex}`,
        thumbnail: (
          <Image
            alt=""
            aria-hidden
            className="size-full object-cover"
            height={64}
            sizes="6rem"
            src={src}
            unoptimized={src.startsWith("http")}
            width={96}
          />
        ),
        title,
      })),
    [photos, title],
  );

  useEffect(() => {
    if (!api) return;
    const sync = () => setIndex(api.selectedScrollSnap());
    sync();
    api.on("select", sync);
    return () => {
      api.off("select", sync);
    };
  }, [api]);

  function show(next: number) {
    const bounded = Math.max(0, Math.min(photos.length - 1, next));
    setIndex(bounded);
    api?.scrollTo(bounded);
  }

  if (photos.length === 0) return <EmptyFrame label={labels.noImage} />;

  return (
    <figure className="grid min-w-0 gap-3">
      <div className="relative" data-slot="listing-media">
        <Carousel
          aria-label={labels.navigation}
          opts={{
            breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
            loop: false,
          }}
          setApi={setApi}
        >
          <CarouselContent className="ml-0">
            {photos.map((src, photoIndex) => (
              <CarouselItem className="pl-0" key={src}>
                <div className={frameClassName}>
                  <Image
                    alt={photoIndex === active ? title : ""}
                    aria-hidden={photoIndex === active ? undefined : true}
                    className="object-cover"
                    fill
                    sizes="(max-width: 768px) 100vw, 40rem"
                    src={src}
                    unoptimized={src.startsWith("http")}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious
            aria-label={labels.previous}
            className="top-1/2 left-3 size-11 bg-background/90"
          />
          <CarouselNext
            aria-label={labels.next}
            className="top-1/2 right-3 size-11 bg-background/90"
          />
        </Carousel>
        <Button
          aria-label={labels.openLightbox}
          className="absolute end-3 bottom-3 grid size-11 place-items-center rounded-full border border-border/70 bg-background/90 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          onClick={() => setLightbox(active)}
          type="button"
          unstyled
        >
          <DecorativeIcon icon={ZoomIn} />
        </Button>
      </div>
      {photos.length > 1 ? (
        <nav aria-label={labels.navigation} className="flex gap-2 overflow-x-auto p-1">
          {photos.map((src, photoIndex) => (
            <Button
              aria-label={`${labels.showImage} ${title}`}
              aria-pressed={photoIndex === active}
              className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-primary"
              key={src}
              onClick={() => show(photoIndex)}
              type="button"
              unstyled
            >
              <Image
                alt=""
                aria-hidden
                className="object-cover"
                fill
                sizes="4rem"
                src={src}
                unoptimized={src.startsWith("http")}
              />
            </Button>
          ))}
        </nav>
      ) : null}
      <GalleryLightbox
        index={lightbox}
        items={items}
        labels={lightboxLabels}
        onIndexChange={setLightbox}
      />
    </figure>
  );
}
