"use client";

import { useEffect, useState } from "react";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@mydevstudio/ui/carousel";
import { Lightbox } from "@mydevstudio/ui/lightbox";

import { ExampleSite, type SiteCard, type SiteKind } from "./ExampleSite";

export type WebsitesCarouselLabels = {
  next: string;
  preview: string;
  previous: string;
  showSlide: string;
  template: string;
  view: string;
};

/**
 * One large website preview with the next one peeking in. Arrows and dots on desktop, swipe on
 * touch; every slide opens the same lightbox with its destination when one exists.
 */
export function HomeWebsitesCarousel({
  cards,
  hrefs,
  labels,
}: {
  cards: readonly SiteCard[];
  hrefs: Partial<Record<SiteKind, string>>;
  labels: WebsitesCarouselLabels;
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  const actionLabel = (card: SiteCard) => (card.id === "portfolio" ? labels.view : labels.template);

  return (
    <div className="home-websites-carousel">
      <Carousel opts={{ align: "start" }} setApi={setApi}>
        <CarouselContent>
          {cards.map((card, index) => (
            <CarouselItem className="basis-[88%] md:basis-[72%]" key={card.id}>
              <Card asChild layout="plain">
                <article
                  className="home-site-slide flex-col"
                  data-active={index === selected || undefined}
                >
                  <div className="relative flex flex-1">
                    <Button
                      aria-label={`${labels.preview}: ${card.label}, ${card.name}`}
                      className="home-site-link"
                      onClick={() => setActive(index)}
                      type="button"
                      unstyled
                    />
                    <ExampleSite card={card} className="home-site-featured" />
                  </div>
                  <div className="home-site-caption">
                    <span>
                      {card.label} · 0{index + 1}
                    </span>
                    <strong>{card.headline}</strong>
                    {hrefs[card.id as SiteKind] && (
                      <Button href={hrefs[card.id as SiteKind]} variant="link">
                        {actionLabel(card)} <span aria-hidden="true">↗</span>
                      </Button>
                    )}
                  </div>
                </article>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="home-websites-controls">
        <Button
          aria-label={labels.previous}
          disabled={!api?.canScrollPrev()}
          onClick={() => api?.scrollPrev()}
          presentation="icon"
          variant="outline"
        >
          <ArrowLeft aria-hidden="true" />
        </Button>
        <div className="home-websites-dots">
          {cards.map((card, index) => (
            <Button
              aria-current={index === selected ? "true" : undefined}
              aria-label={`${labels.showSlide} ${index + 1}: ${card.label}`}
              className="home-websites-dot"
              key={card.id}
              onClick={() => api?.scrollTo(index)}
              type="button"
              variant="ghost"
            />
          ))}
        </div>
        <span className="home-websites-count" role="status">
          {selected + 1} / {cards.length}
        </span>
        <Button
          aria-label={labels.next}
          disabled={!api?.canScrollNext()}
          onClick={() => api?.scrollNext()}
          presentation="icon"
          variant="outline"
        >
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
      <Lightbox
        className="max-w-6xl"
        index={active}
        items={cards.map((card) => ({
          actionLabel: actionLabel(card),
          content: <ExampleSite card={card} className="home-site-large" />,
          description: `${card.label} · ${card.headline}`,
          href: hrefs[card.id as SiteKind],
          id: card.id,
          title: card.name,
        }))}
        layout="preview"
        onIndexChange={setActive}
      />
    </div>
  );
}
