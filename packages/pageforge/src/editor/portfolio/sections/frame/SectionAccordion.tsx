import "./section-views.css";

import { SectionItemCard } from "./SectionItemCard";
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
    <section aria-label={label} className={sectionElementsStyles.element1} id={sectionId}>
      {items.map((item) => (
        <SectionItemCard
          accordion
          defaultOpen={item.id === defaultOpenItemId || undefined}
          item={item}
          key={item.id}
        />
      ))}
    </section>
  );
}
