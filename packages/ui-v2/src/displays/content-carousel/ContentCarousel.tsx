"use client";

import type { ReactNode } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselStatus,
} from "../carousel";

export type ContentCarouselItem = {
  id: string;
  /** The caption under the media. */
  title: ReactNode;
  /** The media shown above the caption, such as an image or preview. */
  content: ReactNode;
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
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-md">
              <div className="aspect-[320/168] w-full overflow-hidden">{item.content}</div>
              <div className="flex flex-col gap-(--spacing-xs) px-(--spacing-lg) py-3">
                <h3 className="text-xl leading-[26px] font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="font-mono text-xs leading-[17px] font-medium text-muted-foreground">
                  {`${pad(index + 1)} / ${pad(items.length)}`}
                </p>
              </div>
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>
      {showControls ? (
        <div className="flex items-center justify-center gap-(--spacing-sm)">
          <CarouselPrevious />
          <CarouselStatus />
          <CarouselNext />
        </div>
      ) : null}
    </Carousel>
  );
}
