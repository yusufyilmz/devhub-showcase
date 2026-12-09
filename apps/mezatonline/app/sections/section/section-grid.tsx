import { cn } from "cn";

import { SectionItemCard } from "./section-item-card";
import { Section } from "./section-surface";
import type { SectionGridOptions } from "./types";

export function SectionGrid({
  items,
  label,
  variant = "cards",
  sectionId,
  className,
}: SectionGridOptions & { className?: string }) {
  if (!items.length) return null;

  return (
    <Section asChild>
      <section aria-label={label} className={className} id={sectionId}>
        <ul
          className={cn(
            "m-0 grid list-none gap-sm p-0",
            variant === "gallery"
              ? "grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))]"
              : "grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))]",
          )}
        >
          {items.map((item) => (
            <li className="min-w-0 wrap-anywhere" key={item.id}>
              <SectionItemCard item={item} />
            </li>
          ))}
        </ul>
      </section>
    </Section>
  );
}
