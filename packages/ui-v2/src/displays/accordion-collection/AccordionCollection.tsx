"use client";

import type { ReactNode } from "react";

import { cn } from "cn";

import { DisclosureItem, type DisclosureItemPresentation } from "../disclosure-item";

export type AccordionCollectionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
};

export type AccordionCollectionProps = {
  items: AccordionCollectionItem[];
  /** Names the region for assistive technology. */
  label: string;
  /** Opens this item first. Other items start closed. */
  defaultOpenItemId?: string;
  /** Passed to each DisclosureItem: plain rows, numbered cards or reveal cards. */
  presentation?: DisclosureItemPresentation;
  className?: string;
  id?: string;
};

/** A stack of expandable questions. Each item keeps its own open state. */
export function AccordionCollection({
  items,
  label,
  defaultOpenItemId,
  presentation = "plain",
  className,
  id,
}: AccordionCollectionProps) {
  if (!items.length) return null;

  return (
    <section
      aria-label={label}
      className={cn("flex flex-col gap-(--spacing-md)", className)}
      id={id}
    >
      {items.map((item, index) => (
        <DisclosureItem
          defaultOpen={item.id === defaultOpenItemId}
          key={item.id}
          number={String(index + 1).padStart(2, "0")}
          presentation={presentation}
          title={item.title}
        >
          {item.content}
        </DisclosureItem>
      ))}
    </section>
  );
}
