import { cn } from "cn";

import { SectionItemCard } from "./section-item-card";
import { Section } from "./section-surface";
import type { SectionAccordionOptions } from "./types";

export function SectionAccordion({
  items,
  label,
  sectionId,
  className,
}: SectionAccordionOptions & { className?: string }) {
  if (!items.length) return null;

  return (
    <Section asChild>
      <section aria-label={label} className={cn("grid gap-sm", className)} id={sectionId}>
        {items.map((item) => (
          <SectionItemCard accordion item={item} key={item.id} />
        ))}
      </section>
    </Section>
  );
}
