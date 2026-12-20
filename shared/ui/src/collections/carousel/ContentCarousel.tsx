"use client";

import type { ReactNode } from "react";

import { safeLink } from "../../utils/safe-link";
import { GalleryItem } from "../gallery/GalleryItem";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselStatus,
} from "./Carousel";

export type ContentCarouselItem = {
  id: string;
  /** The caption under the media. */
  title: ReactNode;
  /** The media shown above the caption, such as an image or preview. */
  content: ReactNode;
  /** Optional destination for the captioned work. */
  href?: string;
};

export type ContentCarouselProps = {
  items: ContentCarouselItem[];
  /** Names the region for assistive technology. */
  label: string;
  /** Shows the previous, next and position controls. Defaults to true. */
  showControls?: boolean;
  className?: string;
  id?: string;
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** A horizontal slider of captioned items, with previous and next controls. */
export function ContentCarousel({
  items,
  label,
  showControls = true,
  className,
  id,
}: ContentCarouselProps) {
  if (!items.length) return null;

  return (
    <Carousel aria-label={label} className={className} id={id}>
      <CarouselContent>
        {items.map((item, index) => (
          <CarouselItem className="basis-[85%] md:basis-1/3" key={item.id}>
            <GalleryItem
              className="h-full shadow-md [&_[data-slot=gallery-item-media]]:aspect-[320/168]"
              href={
                item.href && (safeLink(item.href) || /^\/(?!\/)[^\\\t\n\r]*$/.test(item.href))
                  ? item.href
                  : undefined
              }
              index={`${pad(index + 1)} / ${pad(items.length)}`}
              title={item.title}
              titleAs="h3"
            >
              {item.content}
            </GalleryItem>
          </CarouselItem>
        ))}
      </CarouselContent>
      {showControls ? (
        <div className="flex items-center justify-center gap-sm">
          <CarouselPrevious />
          <CarouselStatus />
          <CarouselNext />
        </div>
      ) : null}
    </Carousel>
  );
}
