import "./section-views.css";

import { SectionItemCard } from "./SectionItemCard";
import { Section } from "./section";
import { sectionElementsStyles } from "./styles";
import type { SectionAccordionOptions } from "./types";

export function SectionAccordion({
  defaultOpenItemId,
  items,
  label,
  sectionId,
}: SectionAccordionOptions) {
  if (!items.length) return null;

  return (
    <Section
      aria-label={label}
      className={sectionElementsStyles.accordion}
      id={sectionId}
      layout="custom"
    >
      {items.map((item) => (
        <SectionItemCard
          accordion
          defaultOpen={item.id === defaultOpenItemId || undefined}
          item={item}
          key={item.id}
        />
      ))}
    </Section>
  );
}
