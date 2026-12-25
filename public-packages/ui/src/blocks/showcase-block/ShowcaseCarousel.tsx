"use client";

import "./showcase-block.css";

import { useEffect, useState } from "react";

import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "../../collections/carousel";
import { Lightbox } from "../../displays/lightbox";
import { SiteMockup } from "../../displays/site-mockup";
import { cn } from "../../styles/cn";
import { previewMonoClass } from "../../theme/preview/preview-styles";
import type { ShowcaseItem, ShowcaseLabels } from "./types";

const captionMeta =
  "font-[family-name:var(--font-geist-mono,ui-monospace),monospace] text-[10px] leading-[1.6] font-medium tracking-[0.13em] text-muted-foreground uppercase";

const dotClass =
  "h-[8px] min-h-[8px] w-[8px] min-w-[8px] rounded-[99px] bg-[color-mix(in_srgb,var(--foreground)_22%,transparent)] p-0 transition-[width,background] duration-[220ms] hover:bg-[color-mix(in_srgb,var(--foreground)_22%,transparent)] aria-[current=true]:w-[26px] aria-[current=true]:bg-primary motion-reduce:transition-none";

/**
 * One large website preview with the next one peeking in. Arrows and dots on desktop, swipe on
 * touch; every slide opens the same lightbox with its destination when one exists.
 */
export function ShowcaseCarousel({
  items,
  labels,
}: {
  items: readonly ShowcaseItem[];
  labels: ShowcaseLabels;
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

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-[20px]">
      <Carousel autoplay="glide" opts={{ align: "start" }} setApi={setApi}>
        <CarouselContent>
          {items.map((item, index) => (
            <CarouselItem className="basis-[88%] md:basis-[72%]" key={item.id}>
              <ShowcaseSlide
                index={index}
                item={item}
                labels={labels}
                onPreview={() => setActive(index)}
                selected={index === selected}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="flex items-center justify-center gap-[12px] max-[761px]:[&>button]:hidden">
        <Button
          aria-label={labels.previous}
          disabled={!api?.canScrollPrev()}
          onClick={() => api?.scrollPrev()}
          presentation="icon"
          variant="outline"
        >
          <ArrowLeft aria-hidden="true" />
        </Button>
        <div className="flex items-center gap-[8px]">
          {items.map((item, index) => (
            <Button
              aria-current={index === selected ? "true" : undefined}
              aria-label={`${labels.showSlide} ${index + 1}: ${item.label}`}
              className={dotClass}
              key={item.id}
              onClick={() => api?.scrollTo(index)}
              type="button"
              variant="ghost"
            />
          ))}
        </div>
        <span
          className={cn(
            "min-w-[3.5rem] text-center text-[11px] font-medium text-muted-foreground",
            previewMonoClass,
            "leading-none",
          )}
          role="status"
        >
          {selected + 1} / {items.length}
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
        items={items.map((item) => ({
          actionLabel: item.actionLabel,
          content: <SiteMockup site={item.site} size="large" />,
          description: `${item.label} · ${item.site.headline}`,
          href: item.href,
          id: item.id,
          title: item.site.name,
        }))}
        layout="preview"
        onIndexChange={setActive}
      />
    </div>
  );
}

function ShowcaseSlide({
  index,
  item,
  labels,
  onPreview,
  selected,
}: {
  index: number;
  item: ShowcaseItem;
  labels: ShowcaseLabels;
  onPreview: () => void;
  selected: boolean;
}) {
  return (
    <Card asChild layout="plain">
      <article
        className="flex h-full flex-col opacity-72 transition-opacity duration-[220ms] ease-[ease] data-active:opacity-100 motion-reduce:transition-none"
        data-active={selected || undefined}
      >
        <div className="relative flex flex-1">
          <Button
            aria-label={`${labels.preview}: ${item.label}, ${item.site.name}`}
            className="showcase-link absolute inset-0 z-1 cursor-pointer rounded-[var(--radius)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            onClick={onPreview}
            type="button"
            unstyled
          />
          <SiteMockup site={item.site} size="featured" />
        </div>
        <div className="flex items-center justify-between gap-[12px] px-[14px] py-[12px] text-[13px] max-[761px]:flex-wrap">
          <span className={captionMeta}>
            {item.label} · 0{index + 1}
          </span>
          <strong className="min-w-0 flex-1 truncate text-[13px] font-medium max-[761px]:hidden">
            {item.site.headline}
          </strong>
          {item.href && (
            <Button href={item.href} variant="link">
              {item.actionLabel}{" "}
              <span aria-hidden="true" className={captionMeta}>
                ↗
              </span>
            </Button>
          )}
        </div>
      </article>
    </Card>
  );
}
