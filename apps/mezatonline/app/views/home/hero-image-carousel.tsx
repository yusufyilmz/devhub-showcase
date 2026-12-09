"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import type { Messages } from "@mezatonline/i18n";

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../components/carousel";

export type HeroSlide = {
  href: string;
  image: string;
  title: string;
};

export function HeroImageCarousel({
  labels,
  slides,
}: {
  labels: Messages["marketplaceHome"];
  slides: readonly HeroSlide[];
}) {
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => api.scrollNext(), 4200);
    return () => window.clearInterval(timer);
  }, [api, slides.length]);

  if (!slides.length) return null;

  return (
    <Carousel
      aria-label={labels.hero}
      className="group overflow-visible"
      opts={{
        breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
        loop: true,
      }}
      setApi={setApi}
    >
      <CarouselContent className="ml-0">
        {slides.map((slide) => (
          <CarouselItem className="pl-0" key={slide.image}>
            <Link className="relative block aspect-[5/4] min-h-80" href={slide.href}>
              <Image
                alt={slide.title}
                className="object-contain object-center p-2 scale-125"
                fill
                sizes="(min-width: 1024px) 50rem, 100vw"
                src={slide.image}
              />
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        aria-label={labels.previousSlide}
        className="left-3 bg-background/80 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
      />
      <CarouselNext
        aria-label={labels.nextSlide}
        className="right-3 bg-background/80 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
      />
    </Carousel>
  );
}
