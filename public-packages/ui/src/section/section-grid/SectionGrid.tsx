import "../section-views.css";

import { Section } from "../section";
import { SectionItemCard } from "../section-item-card";
import { sectionGridClassName } from "../styles";
import type { SectionGridOptions } from "../types";

export function SectionGrid({ items, label, variant = "cards", sectionId }: SectionGridOptions) {
  if (!items.length) return null;

  return (
    <Section aria-label={label} id={sectionId} layout="custom">
      <ul className={sectionGridClassName(variant)}>
        {items.map((item) => (
          <li key={item.id}>
            <SectionItemCard item={item} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
