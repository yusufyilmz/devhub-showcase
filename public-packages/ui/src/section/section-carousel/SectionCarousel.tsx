"use client";

import "../section-views.css";

import { useId } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../collections/carousel";
import { SectionItemCard } from "../section-item-card";
import { sectionElementsStyles } from "../styles";
import type { SectionCarouselOptions } from "../types";

export function SectionCarousel({
  items,
  label,
  previousLabel = "Previous items",
  nextLabel = "Next items",
  sectionId,
}: SectionCarouselOptions) {
  const trackId = useId();
  if (!items.length) return null;

  return (
    <Carousel
      aria-label={label}
      className={sectionElementsStyles.carousel}
      id={sectionId}
      opts={{ align: "start" }}
    >
      <div className={sectionElementsStyles.controls}>
        <CarouselPrevious aria-controls={trackId} aria-label={previousLabel} />
        <CarouselNext aria-controls={trackId} aria-label={nextLabel} />
      </div>
      <CarouselContent id={trackId}>
        {items.map((item) => (
          <CarouselItem
            className="basis-[clamp(min(15rem,85%),45%,25rem)] wrap-anywhere"
            key={item.id}
          >
            <SectionItemCard item={item} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
