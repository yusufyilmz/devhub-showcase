"use client";

import type { ReactNode } from "react";

import { cn } from "cn";

import { DisclosureItem } from "../disclosure-item";
import { NumberedDisclosureItem } from "../numbered-disclosure-item";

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
  /** "plain" uses DisclosureItem rows. "numbered" uses numbered cards. */
  presentation?: "plain" | "numbered";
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
      {items.map((item, index) =>
        presentation === "numbered" ? (
          <NumberedDisclosureItem
            answer={item.content}
            defaultOpen={item.id === defaultOpenItemId}
            key={item.id}
            number={String(index + 1).padStart(2, "0")}
            question={item.title}
          />
        ) : (
          <DisclosureItem
            defaultOpen={item.id === defaultOpenItemId}
            key={item.id}
            title={item.title}
          >
            {item.content}
          </DisclosureItem>
        ),
      )}
    </section>
  );
}
