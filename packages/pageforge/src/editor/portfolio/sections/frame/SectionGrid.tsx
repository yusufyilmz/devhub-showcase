"use client";

import "./section-views.css";

import { SectionItemCard } from "./SectionItemCard";
import { sectionGridClassName } from "./styles";
import type { SectionGridOptions } from "./types";

export function SectionGrid({ items, label, variant = "cards", sectionId }: SectionGridOptions) {
  if (!items.length) return null;

  return (
    <section aria-label={label} id={sectionId}>
      <ul className={sectionGridClassName(variant)}>
        {items.map((item) => (
          <li key={item.id}>
            <SectionItemCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}
