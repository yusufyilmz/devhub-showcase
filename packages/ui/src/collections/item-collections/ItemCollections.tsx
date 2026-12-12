"use client";

import type { ReactNode } from "react";

import { ContentTabs } from "../../navigation/tabs";
import { cn } from "../../theme/cn";
import { Typography } from "../../typography/typography";
import { AccordionCollection } from "../accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselStatus,
} from "../carousel/Carousel";
import { CollectionEntryCard } from "../collection-entry-card";
import { Masonry } from "../masonry/Masonry";
import { Timeline, TimelineHeader, TimelineItem } from "../timeline";

export type ItemCollectionEntry = {
  id: string;
  title: string;
  /** The item body, usually an ItemContent or Media composition. */
  content: ReactNode;
  /** Optional edge-to-edge artwork above the caption in card-based renderers. */
  media?: ReactNode;
  status?: ReactNode;
  metadata?: ReactNode;
  actions?: ReactNode;
};

export type ItemCollectionsRenderer =
  | "cards"
  | "gallery"
  | "masonry"
  | "accordion"
  | "tabs"
  | "carousel"
  | "steps"
  | "timeline"
  | "text";

export type ItemCollectionsProps = {
  items: ItemCollectionEntry[];
  renderer?: ItemCollectionsRenderer;
  /** Grid and stack are card layouts. The host supplies the entry controls. */
  presentation?: "default" | "entries-grid" | "entries-stack";
  /** Plays a staggered entrance for the cards renderer. */
  animateIn?: boolean;
  /** Accessible name for the collection. */
  label: string;
};

/** Lays out a set of items as cards, a grid, a masonry, disclosures, tabs, a carousel, steps, a timeline or plain text. */
export function ItemCollections({
  animateIn = false,
  items,
  renderer = "cards",
  presentation = "default",
  label,
}: ItemCollectionsProps) {
  if (items.length === 0) return null;

  switch (renderer) {
    case "accordion":
      return (
        <AccordionCollection
          data-renderer="accordion"
          data-slot="item-collections"
          defaultOpenItemId={items[0]?.id}
          items={items}
          label={label}
        />
      );
    case "tabs":
      return (
        <ContentTabs
          data-renderer="tabs"
          data-slot="item-collections"
          items={items}
          label={label}
        />
      );
    case "carousel":
      return (
        <Carousel aria-label={label} data-renderer={renderer} data-slot="item-collections">
          <CarouselContent>
            {items.map((item) => (
              <CarouselItem key={item.id}>
                <Entry item={item} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex items-center justify-between gap-md">
            <CarouselPrevious />
            <CarouselStatus />
            <CarouselNext />
          </div>
        </Carousel>
      );
    case "masonry":
      return (
        <Masonry
          aria-label={label}
          data-renderer={renderer}
          data-slot="item-collections"
          role="group"
        >
          {items.map((item) => (
            <CollectionEntryCard {...item} flush key={item.id} />
          ))}
        </Masonry>
      );
    case "steps":
      return (
        <ol
          aria-label={label}
          className="grid gap-md"
          data-renderer={renderer}
          data-slot="item-collections"
        >
          {items.map((item, index) => (
            <li className="grid grid-cols-[auto_1fr] gap-sm" key={item.id}>
              <span className="grid size-8 place-items-center rounded-full bg-primary font-mono text-sm text-primary-foreground">
                {index + 1}
              </span>
              <div className="grid gap-xs">
                <Typography as="h3" className="font-semibold text-foreground" variant="inherit">
                  {item.title}
                </Typography>
                {item.content}
              </div>
            </li>
          ))}
        </ol>
      );
    case "timeline":
      return (
        <Timeline aria-label={label} data-renderer={renderer} data-slot="item-collections">
          {items.map((item) => (
            <TimelineItem key={item.id}>
              <TimelineHeader>
                <Typography as="h3" variant="inherit">
                  {item.title}
                </Typography>
              </TimelineHeader>
              {item.content}
            </TimelineItem>
          ))}
        </Timeline>
      );
    case "text":
      return (
        <section
          aria-label={label}
          className="grid gap-lg"
          data-renderer={renderer}
          data-slot="item-collections"
        >
          {items.map((item) => (
            <div key={item.id}>{item.content}</div>
          ))}
        </section>
      );
    default:
      return (
        <section
          aria-label={label}
          className={cn(
            "grid gap-md",
            renderer === "gallery" || presentation === "entries-grid"
              ? "sm:grid-cols-2 lg:grid-cols-3"
              : presentation === "entries-stack"
                ? "grid-cols-1"
                : "sm:grid-cols-2",
            animateIn &&
              renderer === "cards" &&
              "motion-stagger [--motion-stagger-duration:var(--transition-smooth)] [--motion-stagger-step:60ms]",
          )}
          data-presentation={renderer === "cards" ? presentation : undefined}
          data-renderer={renderer}
          data-slot="item-collections"
        >
          {items.map((item) => (
            <CollectionEntryCard
              {...item}
              elevated={renderer === "cards" && presentation === "default"}
              flush={renderer !== "cards" || presentation === "default"}
              key={item.id}
            />
          ))}
        </section>
      );
  }
}

function Entry({ item }: { item: ItemCollectionEntry }) {
  return (
    <article className="grid gap-sm">
      <Typography as="h3" className="font-semibold text-foreground" variant="inherit">
        {item.title}
      </Typography>
      {item.content}
    </article>
  );
}
