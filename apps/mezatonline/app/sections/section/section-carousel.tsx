"use client";

import { useId, useRef } from "react";

import { cn } from "cn";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "../../components/button";
import { SectionItemCard } from "./section-item-card";
import { Section } from "./section-surface";
import type { SectionCarouselOptions } from "./types";

export function SectionCarousel({
  items,
  label,
  nextLabel = "Next items",
  previousLabel = "Previous items",
  sectionId,
  className,
}: SectionCarouselOptions & { className?: string }) {
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();

  function move(direction: number) {
    const node = list.current;
    if (!node) return;
    const step =
      (node.children[1]?.getBoundingClientRect().left ?? 0) -
        (node.children[0]?.getBoundingClientRect().left ?? 0) || node.clientWidth * 0.85;
    node.scrollBy({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      left: direction * step,
    });
  }

  if (!items.length) return null;

  return (
    <Section asChild>
      <section aria-label={label} className={cn("grid min-w-0 gap-sm", className)} id={sectionId}>
        <div className="flex justify-end gap-1.5">
          <Button
            aria-controls={listId}
            aria-label={previousLabel}
            className="size-9"
            onClick={() => move(-1)}
            size="icon-sm"
            type="button"
            variant="outline"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            aria-controls={listId}
            aria-label={nextLabel}
            className="size-9"
            onClick={() => move(1)}
            size="icon-sm"
            type="button"
            variant="outline"
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
        <ul
          className="flex min-w-0 snap-x snap-mandatory gap-sm overflow-x-auto pb-2 scrollbar-thin"
          id={listId}
          ref={list}
        >
          {items.map((item) => (
            <li
              className="min-w-0 flex-[0_0_clamp(min(15rem,85%),45%,25rem)] snap-start wrap-anywhere"
              key={item.id}
            >
              <SectionItemCard item={item} />
            </li>
          ))}
        </ul>
      </section>
    </Section>
  );
}
