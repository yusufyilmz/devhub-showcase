"use client";

import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

import { cn } from "cn";

import { Card } from "../../cards/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselStatus,
} from "../carousel/Carousel";
import { Masonry } from "../masonry/Masonry";

export type ItemCollectionEntry = {
  id: string;
  title: string;
  /** The item body, usually an ItemContent or ItemMedia composition. */
  content: ReactNode;
  /** Optional edge-to-edge artwork above the caption in card-based renderers. */
  media?: ReactNode;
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
  label,
}: ItemCollectionsProps) {
  if (items.length === 0) return null;

  switch (renderer) {
    case "accordion":
      return <Accordion items={items} label={label} />;
    case "tabs":
      return <Tabs items={items} label={label} />;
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
          <div className="flex items-center justify-between gap-(--spacing-md)">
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
            <CollectionCard item={item} key={item.id} />
          ))}
        </Masonry>
      );
    case "steps":
      return (
        <ol
          aria-label={label}
          className="grid gap-(--spacing-md)"
          data-renderer={renderer}
          data-slot="item-collections"
        >
          {items.map((item, index) => (
            <li className="grid grid-cols-[auto_1fr] gap-(--spacing-sm)" key={item.id}>
              <span className="grid size-8 place-items-center rounded-full bg-primary font-mono text-sm text-primary-foreground">
                {index + 1}
              </span>
              <div className="grid gap-(--spacing-xs)">
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                {item.content}
              </div>
            </li>
          ))}
        </ol>
      );
    case "timeline":
      return (
        <ol
          aria-label={label}
          className="grid gap-(--spacing-lg) border-l-2 border-border pl-(--spacing-md)"
          data-renderer={renderer}
          data-slot="item-collections"
        >
          {items.map((item) => (
            <li className="relative grid gap-(--spacing-xs)" key={item.id}>
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[calc(var(--spacing-md)+5px)] size-2.5 rounded-full bg-primary"
              />
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              {item.content}
            </li>
          ))}
        </ol>
      );
    case "text":
      return (
        <section
          aria-label={label}
          className="grid gap-(--spacing-lg)"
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
            "grid gap-(--spacing-md)",
            renderer === "gallery" ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2",
            animateIn &&
              renderer === "cards" &&
              "motion-stagger [--motion-stagger-duration:var(--transition-smooth)] [--motion-stagger-step:60ms]",
          )}
          data-renderer={renderer}
          data-slot="item-collections"
        >
          {items.map((item) => (
            <CollectionCard elevated={renderer === "cards"} item={item} key={item.id} />
          ))}
        </section>
      );
  }
}

function Entry({ item }: { item: ItemCollectionEntry }) {
  return (
    <article className="grid gap-(--spacing-sm)">
      <h3 className="font-semibold text-foreground">{item.title}</h3>
      {item.content}
    </article>
  );
}

function CollectionCard({ elevated, item }: { elevated?: boolean; item: ItemCollectionEntry }) {
  return (
    <Card
      asChild
      className="gap-0 overflow-hidden rounded-xl"
      layout="plain"
      type={elevated ? "elevated" : "default"}
    >
      <article>
        {item.media != null && (
          <div
            className="aspect-[3/2] w-full overflow-hidden [&>img]:size-full [&>img]:object-cover"
            data-slot="collection-media"
          >
            {item.media}
          </div>
        )}
        <div className="grid content-start gap-(--spacing-xs) px-(--spacing-md) py-(--spacing-sm)">
          <h3 className="font-semibold text-foreground">{item.title}</h3>
          {item.content}
        </div>
      </article>
    </Card>
  );
}

function Accordion({ items, label }: { items: ItemCollectionEntry[]; label: string }) {
  return (
    <section
      aria-label={label}
      className="grid divide-y divide-border rounded-2xl border border-border bg-card"
      data-renderer="accordion"
      data-slot="item-collections"
    >
      {items.map((item, index) => (
        <details className="group p-(--spacing-md)" key={item.id} open={index === 0}>
          <summary className="cursor-pointer list-none rounded-md font-semibold text-foreground outline-none focus-visible:outline-2 focus-visible:outline-ring">
            {item.title}
          </summary>
          <div className="pt-(--spacing-sm)">{item.content}</div>
        </details>
      ))}
    </section>
  );
}

function Tabs({ items, label }: { items: ItemCollectionEntry[]; label: string }) {
  const baseId = useId();
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function move(next: number) {
    const index = (next + items.length) % items.length;
    setSelected(index);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowRight") move(index + 1);
    else if (event.key === "ArrowLeft") move(index - 1);
    else if (event.key === "Home") move(0);
    else if (event.key === "End") move(items.length - 1);
    else return;
    event.preventDefault();
  }

  const active = items[selected];

  return (
    <div className="grid gap-(--spacing-md)" data-renderer="tabs" data-slot="item-collections">
      <div aria-label={label} className="flex flex-wrap gap-(--spacing-xs)" role="tablist">
        {items.map((item, index) => (
          <button
            aria-controls={`${baseId}-panel`}
            aria-selected={index === selected}
            className={cn(
              "rounded-full border px-(--spacing-sm) py-1 text-sm outline-none focus-visible:outline-2 focus-visible:outline-ring",
              index === selected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
            id={`${baseId}-tab-${index}`}
            key={item.id}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            role="tab"
            tabIndex={index === selected ? 0 : -1}
            type="button"
          >
            {item.title}
          </button>
        ))}
      </div>
      <div aria-labelledby={`${baseId}-tab-${selected}`} id={`${baseId}-panel`} role="tabpanel">
        {active?.content}
      </div>
    </div>
  );
}
